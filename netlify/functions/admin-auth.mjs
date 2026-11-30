import {
    adminSessionCookie,
    clearAdminSessionCookie,
    createAdminSession,
    verifyAdminPassword,
    verifyAdminSession
} from './lib/admin-session.mjs';
import {
    clearLoginFailures,
    getLoginLock,
    loginAttemptKey,
    loginAttemptLimit,
    recordLoginFailure
} from './lib/login-attempts.mjs';
import { getStore } from './lib/get-store.mjs';
import { maintenanceResponse } from './lib/maintenance.mjs';

export const config = { path: '/api/admin-auth' };

function jsonResponse(statusCode, body, headers = {}) {
    return new Response(JSON.stringify(body), {
        status: statusCode,
        headers: {
            'content-type': 'application/json; charset=utf-8',
            'cache-control': 'no-store',
            ...headers
        }
    });
}

export async function handleAdminAuth(request, {
    attemptStore,
    now = Date.now()
} = {}) {
    const maintenance = maintenanceResponse();
    if (maintenance) return maintenance;
    const { ADMIN_PASSWORD, ADMIN_SESSION_SECRET } = process.env;

    if (request.method === 'DELETE') {
        return new Response(null, {
            status: 204,
            headers: {
                'cache-control': 'no-store',
                'set-cookie': clearAdminSessionCookie()
            }
        });
    }

    if (!['GET', 'POST'].includes(request.method)) {
        return jsonResponse(405, { error: 'Method not allowed.' }, { allow: 'GET, POST, DELETE' });
    }

    if (!ADMIN_PASSWORD || !ADMIN_SESSION_SECRET || ADMIN_SESSION_SECRET.length < 32) {
        return jsonResponse(503, {
            error: 'Admin sign-in is not configured. Set ADMIN_PASSWORD and a 32-character ADMIN_SESSION_SECRET in the server environment.'
        });
    }

    if (request.method === 'GET') {
        return verifyAdminSession(request, ADMIN_SESSION_SECRET)
            ? jsonResponse(200, { authenticated: true })
            : jsonResponse(401, { error: 'Admin session expired. Please sign in again.' });
    }

    let payload;
    try {
        payload = await request.json();
    } catch {
        return jsonResponse(400, { error: 'Request body must be valid JSON.' });
    }

    const username = typeof payload?.username === 'string' ? payload.username.trim().toLowerCase() : '';
    const attemptKey = loginAttemptKey('admin', 'admin');
    let store;
    let lock;
    try {
        store = attemptStore || getStore('admin-login-attempts');
        lock = await getLoginLock(store, attemptKey, now);
    } catch (error) {
        console.error('Admin login-attempt storage is unavailable.', error);
        return jsonResponse(503, { error: 'Sign-in is temporarily unavailable. Please try again shortly.' });
    }
    if (lock?.lockedUntil) {
        return jsonResponse(429, {
            error: `Account temporarily locked. Please try again in ${Math.max(1, Math.ceil(lock.retryAfterSeconds / 60))} minutes.`
        }, { 'retry-after': String(lock.retryAfterSeconds) });
    }

    if (username !== 'admin' || !verifyAdminPassword(payload?.password, ADMIN_PASSWORD)) {
        try {
            lock = await recordLoginFailure(store, attemptKey, now);
        } catch (error) {
            console.error('Admin login-attempt tracking failed.', error);
            return jsonResponse(503, { error: 'Sign-in is temporarily unavailable. Please try again shortly.' });
        }
        if (lock.lockedUntil) {
            return jsonResponse(429, {
                error: `Account temporarily locked. Please try again in ${Math.max(1, Math.ceil(lock.retryAfterSeconds / 60))} minutes.`
            }, { 'retry-after': String(lock.retryAfterSeconds) });
        }
        const attemptsRemaining = Math.max(0, loginAttemptLimit - lock.attempts);
        return jsonResponse(401, {
            error: `Incorrect username or password. ${attemptsRemaining} failed ${attemptsRemaining === 1 ? 'attempt' : 'attempts'} remaining before temporary lockout.`,
            attemptsRemaining
        });
    }

    try {
        await clearLoginFailures(store, attemptKey);
    } catch (error) {
        console.error('Unable to clear admin login-attempt history.', error);
        return jsonResponse(503, { error: 'Sign-in is temporarily unavailable. Please try again shortly.' });
    }

    const token = createAdminSession(ADMIN_SESSION_SECRET, now);
    return jsonResponse(200, { authenticated: true }, {
        'set-cookie': adminSessionCookie(token)
    });
}

export default function handler(request) {
    return handleAdminAuth(request);
}
