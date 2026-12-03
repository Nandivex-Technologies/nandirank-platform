import { GetSecretValueCommand, SecretsManagerClient } from '@aws-sdk/client-secrets-manager';

/**
 * The production database password lives in an RDS-managed secret that AWS rotates on its own (about every 7 days).
 * A password copied into the environment at deploy time goes stale after a rotation, so the API reads the secret
 * itself: at start-up, and again every few minutes to notice a rotation.
 */

export interface DbSecret {
  username: string;
  password: string;
}

/**
 * Prisma's default pool is 2 x CPUs + 1, which is 3 on the one-CPU server. Every background job holds a connection for
 * its lock while it runs, so that left none for the jobs' own queries or for requests.
 */
export const DB_CONNECTION_LIMIT = 15;

/** Builds the connection string. User and password are URL-encoded because RDS passwords contain symbols. */
export function buildDatabaseUrl(secret: DbSecret, host: string, database: string): string {
  const user = encodeURIComponent(secret.username);
  const password = encodeURIComponent(secret.password);
  return `postgresql://${user}:${password}@${host}:5432/${database}?sslmode=require&connection_limit=${DB_CONNECTION_LIMIT}`;
}

async function fetchSecret(arn: string, region: string): Promise<DbSecret> {
  const client = new SecretsManagerClient({ region });
  try {
    const out = await client.send(new GetSecretValueCommand({ SecretId: arn }));
    const parsed = JSON.parse(out.SecretString ?? '') as Partial<DbSecret>;
    if (!parsed.username || !parsed.password)
      throw new Error('The database secret has no username or password.');
    return { username: parsed.username, password: parsed.password };
  } finally {
    client.destroy();
  }
}

/**
 * When DB_SECRET_ARN and DB_HOST are set, points DATABASE_URL at the current password from Secrets Manager.
 * Otherwise (local development, tests) DATABASE_URL is left as it is. Call before Prisma is created.
 * Returns the password now in use, or null when the secret is not used.
 */
export async function applyDbSecret(env: NodeJS.ProcessEnv = process.env): Promise<string | null> {
  const arn = env.DB_SECRET_ARN;
  const host = env.DB_HOST;
  if (!arn || !host) return null;
  const secret = await fetchSecret(arn, env.AWS_REGION ?? 'ap-south-1');
  env.DATABASE_URL = buildDatabaseUrl(secret, host, env.DB_NAME ?? 'parakh');
  return secret.password;
}

/**
 * Checks the secret every `everyMs`. When the password has changed, calls `onRotated`; the caller restarts the
 * process so it comes back up with the new password. A failed check is logged and tried again next time.
 */
export function watchDbSecret(
  currentPassword: string,
  onRotated: () => void,
  everyMs = 5 * 60_000,
  env: NodeJS.ProcessEnv = process.env,
): NodeJS.Timeout | null {
  const arn = env.DB_SECRET_ARN;
  if (!arn || !env.DB_HOST) return null;
  const timer = setInterval(() => {
    fetchSecret(arn, env.AWS_REGION ?? 'ap-south-1')
      .then((secret) => {
        if (secret.password !== currentPassword) onRotated();
      })
      .catch((err: unknown) =>
        console.error(
          'Could not check the database secret',
          err instanceof Error ? err.message : err,
        ),
      );
  }, everyMs);
  timer.unref();
  return timer;
}
