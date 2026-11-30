import {
    clearLoginFailures,
    getLoginLock,
    loginAttemptKey,
    loginAttemptLimit,
    loginLockDurationMs,
    recordLoginFailure
} from './login-attempts.mjs';

export const cashierLoginAttemptLimit = loginAttemptLimit;
export const cashierLoginLockDurationMs = loginLockDurationMs;
export const cashierLoginAttemptKey = username => loginAttemptKey('cashier', username);
export const getCashierLoginLock = getLoginLock;
export const recordCashierLoginFailure = recordLoginFailure;
export const clearCashierLoginFailures = clearLoginFailures;
