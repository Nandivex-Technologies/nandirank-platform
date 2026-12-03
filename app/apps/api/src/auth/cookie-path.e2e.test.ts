import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { TestContext, createTestApp, rawSetCookie, signUp } from '../../test/helpers';

// In production Caddy serves the API under /api, so the browser only sends the cookie back if its
// path includes that prefix. Without it a page refresh signs the user out.
let ctx: TestContext;

beforeAll(async () => {
  process.env.API_PATH_PREFIX = '/api';
  ctx = await createTestApp();
  await ctx.reset();
});
afterAll(async () => {
  delete process.env.API_PATH_PREFIX;
  await ctx.app.close();
});

describe('refresh cookie behind a path prefix', () => {
  it('sets and clears the cookie on the prefixed path', async () => {
    const { cookie } = await signUp(ctx);
    const refreshed = await ctx.http().post('/auth/refresh').set('Cookie', cookie).expect(200);
    expect(rawSetCookie(refreshed)).toMatch(/Path=\/api\/auth;/);

    const out = await ctx.http().post('/auth/logout').set('Cookie', cookie).expect(204);
    expect(rawSetCookie(out)).toMatch(/Path=\/api\/auth;/);
  });
});
