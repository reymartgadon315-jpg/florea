import { getStore } from './lib/get-store.mjs';

export const config = { path: '/api/system-status' };

function jsonResponse(statusCode, body) {
    return new Response(JSON.stringify(body), {
        status: statusCode,
        headers: {
            'content-type': 'application/json; charset=utf-8',
            'cache-control': 'no-store'
        }
    });
}

export async function handleSystemStatusRequest(request, { statusStore } = {}) {
    if (request.method !== 'GET') {
        return jsonResponse(405, { error: 'Method not allowed.' });
    }

    const databaseConfigured = process.env.STORAGE_PROVIDER === 'postgres';
    try {
        const store = statusStore || getStore('staff-system-status');
        await store.getWithMetadata('connectivity-probe', { type: 'text' });
        return jsonResponse(200, {
            backend: true,
            database: databaseConfigured,
            databaseConfigured,
            storage: true
        });
    } catch (error) {
        console.error('Staff login storage connectivity check failed.', error);
        return jsonResponse(503, {
            backend: true,
            database: false,
            databaseConfigured,
            storage: false
        });
    }
}

export default function handler(request) {
    return handleSystemStatusRequest(request);
}
