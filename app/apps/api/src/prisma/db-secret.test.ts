import { describe, expect, it } from 'vitest';
import { applyDbSecret, buildDatabaseUrl, watchDbSecret } from './db-secret';

describe('db secret', () => {
  it('encodes symbols in the user and password', () => {
    const url = buildDatabaseUrl(
      { username: 'parakh_admin', password: 'p@ss:/w#rd?' },
      'db.example.com',
      'parakh',
    );
    expect(url).toBe(
      'postgresql://parakh_admin:p%40ss%3A%2Fw%23rd%3F@db.example.com:5432/parakh?sslmode=require&connection_limit=15',
    );
    expect(new URL(url).host).toBe('db.example.com:5432');
  });

  it('leaves DATABASE_URL alone when no secret is configured', async () => {
    const env = { DATABASE_URL: 'postgresql://local' } as NodeJS.ProcessEnv;
    expect(await applyDbSecret(env)).toBeNull();
    expect(env.DATABASE_URL).toBe('postgresql://local');
    expect(watchDbSecret('x', () => undefined, 1000, env)).toBeNull();
  });
});
