import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import test from 'node:test';
import { Script } from 'node:vm';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

test('build serves the customer storefront at the clean root URL', () => {
    const build = spawnSync(process.execPath, [path.join(root, 'scripts', 'build-site.js')], {
        cwd: root,
        encoding: 'utf8'
    });

    assert.equal(build.status, 0, build.stderr || build.stdout);
    const index = fs.readFileSync(path.join(root, 'dist', 'index.html'), 'utf8');
    const storefront = fs.readFileSync(path.join(root, 'dist', 'florea-prototype.html'), 'utf8');
    const appVersion = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8')).version;

    assert.equal(index, storefront);
    assert.ok(storefront.includes(`<span class="staff-login-version" data-app-version>v${appVersion}</span>`));
    assert.doesNotMatch(storefront, /__FLOREA_APP_VERSION__/);
    assert.match(index, /florea-orders\.js/);
    assert.match(index, /florea-prototype\.js/);
    assert.doesNotMatch(storefront, /admin-qr-code|QR Menu Code|qrcode\.min\.js/i);
    assert.ok(fs.existsSync(path.join(root, 'dist', 'florea-accounting.mjs')));
    assert.match(fs.readFileSync(path.join(root, 'dist', 'florea-ui-actions.js'), 'utf8'), /florea-accounting\.mjs/);

    const inlineScripts = [...storefront.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)];
    for (const [index, [, attributes, source]] of inlineScripts.entries()) {
        const type = /\btype\s*=\s*["']([^"']+)["']/i.exec(attributes)?.[1].toLowerCase();
        if (/\bsrc\s*=/.test(attributes) ||
            (type && !['text/javascript', 'application/javascript'].includes(type))) {
            continue;
        }
        assert.doesNotThrow(
            () => new Script(source, { filename: `inline-script-${index + 1}.js` }),
            `inline script ${index + 1} should parse`
        );
    }

    for (const route of ['admin', 'cashier', 'staff']) {
        const portal = fs.readFileSync(path.join(root, 'dist', route, 'index.html'), 'utf8');
        assert.match(portal, /<base href="\/">/);
        assert.match(portal, /florea-prototype\.css/);
        assert.match(portal, /florea-prototype\.js/);
    }
});
