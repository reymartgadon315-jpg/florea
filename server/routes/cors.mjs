export function getApiCorsHeaders(origin, allowedOrigin, allowLocalhost = false) {
    const headers = { vary: 'Origin' };
    let isLocalhost = false;
    if (allowLocalhost && origin) {
        try {
            const parsedOrigin = new URL(origin);
            isLocalhost = ['http:', 'https:'].includes(parsedOrigin.protocol) &&
                ['localhost', '127.0.0.1'].includes(parsedOrigin.hostname);
        } catch {}
    }
    const allowed = Boolean(origin && (
        (allowedOrigin && origin === allowedOrigin) ||
        isLocalhost
    ));

    if (allowed) {
        headers['access-control-allow-origin'] = isLocalhost ? origin : allowedOrigin;
        headers['access-control-allow-credentials'] = 'true';
    }

    return { allowed, headers };
}
