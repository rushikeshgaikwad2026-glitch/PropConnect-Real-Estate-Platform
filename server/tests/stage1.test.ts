import assert from 'node:assert/strict';
import http from 'node:http';
import test from 'node:test';
import { createApp } from '../app.ts';

async function startTestServer(): Promise<{
  baseUrl: string;
  close: () => Promise<void>;
}> {
  const app = createApp();
  const server = http.createServer(app);
  await new Promise<void>((resolve) => {
    server.listen(0, '127.0.0.1', () => resolve());
  });
  const addr = server.address();
  if (!addr || typeof addr === 'string') {
    throw new Error('Unexpected server address');
  }
  return {
    baseUrl: `http://127.0.0.1:${addr.port}`,
    close: () => new Promise<void>((resolve) => server.close(() => resolve())),
  };
}

test('Stage 1 API health, auth, RBAC enforcement, and preview dashboard', async () => {
  const srv = await startTestServer();
  try {
    // 1. Health reports DB pending
    const healthRes = await fetch(`${srv.baseUrl}/api/health`);
    assert.equal(healthRes.status, 200);
    const healthJson = (await healthRes.json()) as {
      status: string;
      database: { connected: boolean };
    };
    assert.equal(healthJson.status, 'ok');
    assert.equal(healthJson.database.connected, false);

    // 2. Unauthenticated dashboard request is rejected (401 ERR-001)
    const unauthDash = await fetch(`${srv.baseUrl}/api/dashboard`);
    assert.equal(unauthDash.status, 401);

    // 3. Real Estate Agent preview login succeeds, gets scoped dashboard, and is blocked from admin RBAC route (403 ERR-002)
    const agentLogin = await fetch(`${srv.baseUrl}/api/auth/preview-session`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ roleCode: 'REAL_ESTATE_AGENT' }),
    });
    assert.equal(agentLogin.status, 200);
    const agentSession = (await agentLogin.json()) as {
      token: string;
      user: { agentProfileId: string | null };
    };
    assert.ok(agentSession.token);
    assert.ok(agentSession.user.agentProfileId);

    const agentAdminCheck = await fetch(`${srv.baseUrl}/api/admin/rbac-check`, {
      headers: { Authorization: `Bearer ${agentSession.token}` },
    });
    assert.equal(agentAdminCheck.status, 403);

    const agentDash = await fetch(`${srv.baseUrl}/api/dashboard?location=Kharadi`, {
      headers: { Authorization: `Bearer ${agentSession.token}` },
    });
    assert.equal(agentDash.status, 200);
    const dashJson = (await agentDash.json()) as {
      isDemoData: boolean;
      kpis: unknown[];
    };
    assert.equal(dashJson.isDemoData, true);
    assert.equal(dashJson.kpis.length, 10);

    // 4. Administrator login succeeds, has no agentProfileId, and passes admin RBAC check
    const adminLogin = await fetch(`${srv.baseUrl}/api/auth/preview-session`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ roleCode: 'ADMINISTRATOR' }),
    });
    assert.equal(adminLogin.status, 200);
    const adminSession = (await adminLogin.json()) as {
      token: string;
      user: { agentProfileId: string | null };
    };
    assert.equal(adminSession.user.agentProfileId, null);

    const adminCheck = await fetch(`${srv.baseUrl}/api/admin/rbac-check`, {
      headers: { Authorization: `Bearer ${adminSession.token}` },
    });
    assert.equal(adminCheck.status, 200);

    // 5. Logout revokes token
    const logoutRes = await fetch(`${srv.baseUrl}/api/auth/logout`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${adminSession.token}` },
    });
    assert.equal(logoutRes.status, 200);

    const afterLogout = await fetch(`${srv.baseUrl}/api/auth/me`, {
      headers: { Authorization: `Bearer ${adminSession.token}` },
    });
    assert.equal(afterLogout.status, 401);
  } finally {
    await srv.close();
  }
});
