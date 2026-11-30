import test from 'node:test';
import assert from 'node:assert/strict';
import systemStatus, { handleSystemStatusRequest } from '../netlify/functions/system-status.mjs';
import { getApiHandler } from '../server/routes/api-routes.mjs';

function request(method = 'GET') {
    return new Request('https://example.test/api/system-status', { method });
}

async function withStorageProvider(provider, callback) {
    const original = process.env.STORAGE_PROVIDER;
    if (provider === undefined) delete process.env.STORAGE_PROVIDER;
    else process.env.STORAGE_PROVIDER = provider;
    try {
        return await callback();
    } finally {
        if (original === undefined) delete process.env.STORAGE_PROVIDER;
        else process.env.STORAGE_PROVIDER = original;
    }
}

test('system status confirms backend and configured database only after a successful storage probe', async () => {
    await withStorageProvider('postgres', async () => {
        const response = await handleSystemStatusRequest(request(), {
            statusStore: { getWithMetadata: async () => null }
        });
        assert.equal(response.status, 200);
        assert.deepEqual(await response.json(), {
            backend: true,
            database: true,
            databaseConfigured: true,
            storage: true
        });
    });
});

test('system status never reports a database connection after the probe fails', async () => {
    await withStorageProvider('postgres', async () => {
        const originalError = console.error;
        console.error = () => {};
        try {
            const response = await handleSystemStatusRequest(request(), {
                statusStore: { getWithMetadata: async () => { throw new Error('database unavailable'); } }
            });
            assert.equal(response.status, 503);
            assert.deepEqual(await response.json(), {
                backend: true,
                database: false,
                databaseConfigured: true,
                storage: false
            });
        } finally {
            console.error = originalError;
        }
    });
});

test('system status distinguishes healthy blob storage from an unconfigured database', async () => {
    await withStorageProvider(undefined, async () => {
        const response = await handleSystemStatusRequest(request(), {
            statusStore: { getWithMetadata: async () => null }
        });
        assert.equal(response.status, 200);
        assert.deepEqual(await response.json(), {
            backend: true,
            database: false,
            databaseConfigured: false,
            storage: true
        });
    });
});

test('system status is available through the shared API router', () => {
    assert.equal(getApiHandler('/api/system-status').handler, systemStatus);
});

test('system status rejects methods other than GET', async () => {
    const response = await handleSystemStatusRequest(request('POST'), {
        statusStore: { getWithMetadata: async () => null }
    });
    assert.equal(response.status, 405);
});
