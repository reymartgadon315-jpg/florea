const installDialog = document.getElementById('install-app-dialog');
const installIntro = document.getElementById('install-app-intro');
const installSteps = document.getElementById('install-app-steps');
const installNote = document.getElementById('install-app-note');
const closeInstallDialog = document.querySelector('.install-app-dialog__close');
const installConfirm = document.getElementById('install-app-confirm');
const installLater = document.getElementById('install-app-later');
const installShortcut = document.getElementById('customer-install-app');
const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const isAndroid = /android/i.test(navigator.userAgent);
const isAndroidChrome = isAndroid &&
    /Chrome\/\d+/i.test(navigator.userAgent) &&
    !/(?:\bwv\b|MiuiBrowser|UCBrowser|SamsungBrowser|EdgA|OPR|DuckDuckGo)/i.test(navigator.userAgent);
const isCustomerView = window.location.pathname === '/' ||
    /^\/menu\/?$/.test(window.location.pathname) ||
    new URLSearchParams(window.location.search).get('view') === 'customer';
const installPromptShownKey = 'florea-install-prompt-shown';
let deferredInstallPrompt = null;
let automaticPromptShown = false;

if ('serviceWorker' in navigator && window.isSecureContext) {
    let hasController = Boolean(navigator.serviceWorker.controller);
    let isReloadingForUpdate = false;

    navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (!hasController) {
            hasController = true;
            return;
        }
        if (isReloadingForUpdate) return;
        isReloadingForUpdate = true;
        window.location.reload();
    });

    navigator.serviceWorker.register('/service-worker.js', { updateViaCache: 'none' })
        .then(registration => {
            const checkForUpdates = () => {
                if (document.visibilityState !== 'visible') return;
                registration.update().catch(error => {
                    console.error('Unable to check for app updates.', error);
                });
            };

            checkForUpdates();
            document.addEventListener('visibilitychange', checkForUpdates);
        })
        .catch(error => {
            console.error('Unable to register service worker for app updates.', error);
        });
}

if (installDialog && installIntro && installSteps && installNote && closeInstallDialog && installConfirm && installLater) {
    const isInstalled = () =>
        window.matchMedia('(display-mode: standalone)').matches ||
        window.matchMedia('(display-mode: fullscreen)').matches ||
        navigator.standalone === true;

    const hasSeenAutomaticPrompt = () => {
        try {
            return sessionStorage.getItem(installPromptShownKey) === 'true';
        } catch (error) {
            console.warn('Unable to check whether the install prompt was already shown.', error);
            return automaticPromptShown;
        }
    };

    const markAutomaticPromptShown = () => {
        automaticPromptShown = true;
        try {
            sessionStorage.setItem(installPromptShownKey, 'true');
        } catch (error) {
            console.warn('Unable to remember that the install prompt was shown.', error);
        }
    };

    const setInstallInstructions = () => {
        const steps = isIOS
            ? [
                'Open this page in Safari.',
                'Tap the Share button.',
                'Scroll down, tap Add to Home Screen, then tap Add.'
            ]
            : [
                'Open your browser menu.',
                'Choose Install app or Add to Home screen.',
                'Confirm to add Floréa to your device.'
            ];
        installIntro.textContent = isIOS
            ? 'Add Floréa to your Home Screen for quick access:'
            : 'Install Floréa on your device for quick access:';
        installSteps.replaceChildren(...steps.map(step => {
            const item = document.createElement('li');
            item.textContent = step;
            return item;
        }));
        installSteps.hidden = false;
        installNote.textContent = isIOS
            ? 'If this page opened inside another app, open it in Safari first.'
            : 'The exact option name may vary by browser.';
        installNote.hidden = false;
        installConfirm.hidden = true;
    };

    const setNativeInstallPrompt = () => {
        installIntro.textContent = 'Install Floréa for quick access to the menu and ordering.';
        installSteps.replaceChildren();
        installSteps.hidden = true;
        installNote.hidden = true;
        installConfirm.textContent = 'Install app';
        installConfirm.hidden = false;
    };

    const setAndroidInstallFallback = () => {
        installIntro.textContent = 'Tap below to open Floréa in Chrome and continue installation.';
        installSteps.replaceChildren();
        installSteps.hidden = true;
        installNote.hidden = true;
        installConfirm.textContent = 'Install app';
        installConfirm.hidden = false;
    };

    const configureInstallDialog = () => {
        if (deferredInstallPrompt) setNativeInstallPrompt();
        else if (isAndroid) setAndroidInstallFallback();
        else setInstallInstructions();
    };

    const showAutomaticPrompt = () => {
        if (!isCustomerView || isInstalled() || installDialog.open || hasSeenAutomaticPrompt()) return;
        markAutomaticPromptShown();
        configureInstallDialog();
        installDialog.showModal();
    };

    window.addEventListener('beforeinstallprompt', event => {
        if (!isCustomerView) return;
        event.preventDefault();
        deferredInstallPrompt = event;
        setNativeInstallPrompt();
        if (!isInstalled() && !installDialog.open && !hasSeenAutomaticPrompt()) {
            showAutomaticPrompt();
        }
    });

    window.addEventListener('appinstalled', () => {
        deferredInstallPrompt = null;
        if (installShortcut) installShortcut.hidden = true;
        if (installDialog.open) installDialog.close();
    });

    if (installShortcut && isCustomerView) {
        installShortcut.hidden = isInstalled();
        installShortcut.addEventListener('click', () => {
            if (isInstalled()) return;
            configureInstallDialog();
            if (!installDialog.open) installDialog.showModal();
        });
    }

    installConfirm.addEventListener('click', async () => {
        const promptEvent = deferredInstallPrompt;
        if (!promptEvent) {
            if (isAndroid && !isAndroidChrome) {
                const currentUrl = new URL(window.location.href);
                const chromeIntent = `intent://${currentUrl.host}${currentUrl.pathname}${currentUrl.search}#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url=${encodeURIComponent(currentUrl.href)};end`;
                window.location.assign(chromeIntent);
            } else {
                setInstallInstructions();
            }
            return;
        }
        deferredInstallPrompt = null;
        installConfirm.disabled = true;
        try {
            await promptEvent.prompt();
            await promptEvent.userChoice;
            installDialog.close();
        } catch (error) {
            console.error('Unable to start the Floréa app installation.', error);
            setInstallInstructions();
        } finally {
            installConfirm.disabled = false;
        }
    });

    installLater.addEventListener('click', () => installDialog.close());
    closeInstallDialog.addEventListener('click', () => installDialog.close());
    installDialog.addEventListener('click', event => {
        if (event.target === installDialog) installDialog.close();
    });

    if (isCustomerView && !isInstalled() && (isIOS || isAndroid || window.matchMedia('(pointer: coarse)').matches)) {
        window.addEventListener('DOMContentLoaded', () => {
            window.setTimeout(showAutomaticPrompt, 700);
        }, { once: true });
    }
}
