import test from 'node:test';
import assert from 'node:assert/strict';
import { handleAdminAuth } from '../netlify/functions/admin-auth.mjs';

const secret = 'admin-auth-test-secret-with-at-least-thirty-two-characters';

class MemoryAttemptStore {
    records = new Map();
    nextEtag = 0;

    async getWithMetadata(key) {
        const record = this.records.get(key);
        return record ? {
            data: JSON.parse(JSON.stringify(record.data)),
            etag: record.etag
        } : null;
    }

    async setJSON(key, data, options = {}) {
        const current = this.records.get(key);
        if (options.onlyIfNew && current) return { modified: false };
        if (options.onlyIfMatch !== undefined && current?.etag !== options.onlyIfMatch) {
            return { modified: false };
        }
        this.records.set(key, { data: JSON.parse(JSON.stringify(data)), etag: String(++this.nextEtag) });
        return { modified: true };
    }

    async delete(key) {
        this.records.delete(key);
    }
}

function request(method, body, cookie) {
    return new Request('https://example.test/api/admin-auth', {
        method,
        headers: {
            ...(body === undefined ? {} : { 'content-type': 'application/json' }),
            ...(cookie ? { cookie } : {})
        },
        ...(body === undefined ? {} : { body: JSON.stringify(body) })
    });
}

async function withAdminConfig(callback) {
    const originalPassword = process.env.ADMIN_PASSWORD;
    const originalSecret = process.env.ADMIN_SESSION_SECRET;
    const originalMaintenance = process.env.API_MAINTENANCE_MODE;
    process.env.ADMIN_PASSWORD = 'test-password';
    process.env.ADMIN_SESSION_SECRET = secret;
    delete process.env.API_MAINTENANCE_MODE;
    try {
        return await callback();
    } finally {
        if (originalPassword === undefined) delete process.env.ADMIN_PASSWORD;
        else process.env.ADMIN_PASSWORD = originalPassword;
        if (originalSecret === undefined) delete process.env.ADMIN_SESSION_SECRET;
        else process.env.ADMIN_SESSION_SECRET = originalSecret;
        if (originalMaintenance === undefined) delete process.env.API_MAINTENANCE_MODE;
        else process.env.API_MAINTENANCE_MODE = originalMaintenance;
    }
}

test('admin auth locks after five failed attempts and permits login after expiration', async () => {
    await withAdminConfig(async () => {
        const attemptStore = new MemoryAttemptStore();
        const now = 1_800_000_000_000;

        for (let attempt = 0; attempt < 4; attempt += 1) {
            const response = await handleAdminAuth(request('POST', {
                username: 'admin',
                password: 'wrong-password'
            }), { attemptStore, now });
            assert.equal(response.status, 401);
            assert.equal((await response.json()).attemptsRemaining, 4 - attempt);
        }

        const fifthFailure = await handleAdminAuth(request('POST', {
            username: 'admin',
            password: 'wrong-password'
        }), { attemptStore, now });
        assert.equal(fifthFailure.status, 429);
        assert.equal(Number(fifthFailure.headers.get('retry-after')), 900);

        const locked = await handleAdminAuth(request('POST', {
            username: 'admin',
            password: 'test-password'
        }), { attemptStore, now });
        assert.equal(locked.status, 429);

        const unlocked = await handleAdminAuth(request('POST', {
            username: 'admin',
            password: 'test-password'
        }), { attemptStore, now: now + 15 * 60 * 1000 });
        assert.equal(unlocked.status, 200);
        assert.match(unlocked.headers.get('set-cookie'), /HttpOnly/);
    });
});

test('successful admin authentication clears its failed-attempt count', async () => {
    await withAdminConfig(async () => {
        const attemptStore = new MemoryAttemptStore();
        const now = 1_800_000_000_000;
        const failed = await handleAdminAuth(request('POST', {
            username: 'admin',
            password: 'wrong-password'
        }), { attemptStore, now });
        assert.equal((await failed.json()).attemptsRemaining, 4);

        const accepted = await handleAdminAuth(request('POST', {
            username: 'admin',
            password: 'test-password'
        }), { attemptStore, now });
        assert.equal(accepted.status, 200);

        const newFailure = await handleAdminAuth(request('POST', {
            username: 'admin',
            password: 'wrong-password'
        }), { attemptStore, now });
        assert.equal((await newFailure.json()).attemptsRemaining, 4);
    });
});
