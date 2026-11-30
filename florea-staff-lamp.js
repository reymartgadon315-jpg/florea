(() => {
    const svgNamespace = 'http://www.w3.org/2000/svg';
    const chainLinkCount = 12;

    function lampArtwork(instanceId) {
        return `
            <svg class="staff-lamp-art" viewBox="0 0 760 590" role="group" aria-label="Desk lamp with a pull chain">
                <defs>
                    <linearGradient id="lamp-metal-${instanceId}" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0" stop-color="#6f5131"/>
                        <stop offset=".2" stop-color="#f0c46d"/>
                        <stop offset=".42" stop-color="#8f5c27"/>
                        <stop offset=".62" stop-color="#f8d78a"/>
                        <stop offset="1" stop-color="#68451f"/>
                    </linearGradient>
                    <linearGradient id="lamp-black-${instanceId}" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0" stop-color="#403831"/>
                        <stop offset=".28" stop-color="#171514"/>
                        <stop offset=".62" stop-color="#302b27"/>
                        <stop offset="1" stop-color="#090909"/>
                    </linearGradient>
                    <linearGradient id="lamp-shade-${instanceId}" x1=".15" y1="0" x2=".8" y2="1">
                        <stop offset="0" stop-color="#57504a"/>
                        <stop offset=".16" stop-color="#211e1c"/>
                        <stop offset=".57" stop-color="#090909"/>
                        <stop offset=".86" stop-color="#29231e"/>
                        <stop offset="1" stop-color="#080808"/>
                    </linearGradient>
                    <linearGradient id="lamp-interior-${instanceId}" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0" stop-color="#fff5dc"/>
                        <stop offset="1" stop-color="#c89143"/>
                    </linearGradient>
                    <linearGradient id="lamp-beam-${instanceId}" x1="0" y1="0" x2="1" y2=".1">
                        <stop offset="0" stop-color="#ffc75f" stop-opacity=".5"/>
                        <stop offset="1" stop-color="#ffc75f" stop-opacity="0"/>
                    </linearGradient>
                    <linearGradient id="lamp-beam-core-${instanceId}" x1="0" y1="0" x2="1" y2=".1">
                        <stop offset="0" stop-color="#ffe2a0" stop-opacity=".36"/>
                        <stop offset=".48" stop-color="#ffc75f" stop-opacity=".14"/>
                        <stop offset="1" stop-color="#ffc75f" stop-opacity="0"/>
                    </linearGradient>
                    <radialGradient id="lamp-glow-${instanceId}">
                        <stop offset="0" stop-color="#ffc75f" stop-opacity=".3"/>
                        <stop offset="1" stop-color="#ffc75f" stop-opacity="0"/>
                    </radialGradient>
                    <filter id="lamp-soft-glow-${instanceId}" x="-40%" y="-30%" width="180%" height="180%">
                        <feGaussianBlur stdDeviation="13"/>
                    </filter>
                </defs>
                <ellipse class="staff-lamp-ambient-glow" cx="512" cy="324" rx="310" ry="206"
                    fill="url(#lamp-glow-${instanceId})" filter="url(#lamp-soft-glow-${instanceId})"/>
                <ellipse class="staff-lamp-floor-glow" cx="560" cy="480" rx="210" ry="78"
                    fill="url(#lamp-glow-${instanceId})" filter="url(#lamp-soft-glow-${instanceId})"/>
                <path class="staff-lamp-beam" d="M566 263 L760 315 L760 494 L566 301 Z"
                    fill="url(#lamp-beam-${instanceId})" filter="url(#lamp-soft-glow-${instanceId})"/>
                <path class="staff-lamp-beam staff-lamp-beam-ray" d="M558 270 L760 323 L760 344 L560 289Z"
                    fill="url(#lamp-beam-core-${instanceId})"/>
                <path class="staff-lamp-beam staff-lamp-beam-ray" d="M562 290 L760 412 L760 439 L562 306Z"
                    fill="url(#lamp-beam-core-${instanceId})"/>
                <g class="staff-lamp-particles" aria-hidden="true">
                    <circle class="staff-lamp-particle" cx="598" cy="329" r="2.5"/>
                    <circle class="staff-lamp-particle" cx="635" cy="350" r="1.8"/>
                    <circle class="staff-lamp-particle" cx="683" cy="369" r="2.2"/>
                    <circle class="staff-lamp-particle" cx="720" cy="402" r="1.7"/>
                    <circle class="staff-lamp-particle" cx="618" cy="414" r="2"/>
                    <circle class="staff-lamp-particle" cx="671" cy="438" r="2.5"/>
                    <circle class="staff-lamp-particle" cx="744" cy="365" r="1.8"/>
                    <circle class="staff-lamp-particle" cx="579" cy="381" r="1.6"/>
                </g>
                <ellipse cx="305" cy="510" rx="148" ry="21" fill="#050505" opacity=".8"/>
                <path d="M207 475 Q207 458 226 454 L385 454 Q405 458 405 475 L393 509 Q390 518 374 519 L238 519 Q222 517 219 508Z"
                    fill="url(#lamp-black-${instanceId})" stroke="url(#lamp-metal-${instanceId})" stroke-width="4"/>
                <ellipse cx="305" cy="472" rx="98" ry="18" fill="#37302a" stroke="url(#lamp-metal-${instanceId})" stroke-width="4"/>
                <path d="M277 460 L285 424 Q305 414 325 424 L334 460Z" fill="url(#lamp-metal-${instanceId})"/>
                <path d="M296 430 L320 399 L344 413 L322 450Z" fill="url(#lamp-black-${instanceId})" stroke="#72572f" stroke-width="4"/>
                <path d="M328 405 L256 291 L276 276 L351 394Z" fill="url(#lamp-black-${instanceId})" stroke="#70542e" stroke-width="4"/>
                <path d="M262 286 L394 165 L413 184 L278 302Z" fill="url(#lamp-black-${instanceId})" stroke="#70542e" stroke-width="4"/>
                <g fill="url(#lamp-metal-${instanceId})" stroke="#543716" stroke-width="3">
                    <circle cx="337" cy="407" r="22"/><circle cx="267" cy="289" r="19"/><circle cx="404" cy="175" r="18"/>
                </g>
                <g fill="#f3d486" opacity=".72">
                    <circle cx="330" cy="399" r="5"/><circle cx="260" cy="282" r="4"/><circle cx="397" cy="169" r="4"/>
                </g>
                <path d="M386 178 Q388 128 435 112 Q483 97 517 130 L540 157 L465 208Z"
                    fill="url(#lamp-black-${instanceId})" stroke="#80613a" stroke-width="4"/>
                <path d="M415 186 Q433 128 486 134 Q541 140 566 196 L590 252 L461 312 Q431 275 416 222 Q411 204 415 186Z"
                    fill="url(#lamp-shade-${instanceId})" stroke="#927047" stroke-width="4"/>
                <path d="M432 192 Q448 151 486 151" fill="none" stroke="#8f8271" stroke-opacity=".35" stroke-width="5"/>
                <ellipse cx="527" cy="282" rx="75" ry="22" transform="rotate(-25 527 282)"
                    fill="url(#lamp-interior-${instanceId})" stroke="#bc945a" stroke-width="5"/>
                <ellipse cx="527" cy="282" rx="62" ry="14" transform="rotate(-25 527 282)"
                    fill="#39291c" opacity=".65"/>
                <ellipse cx="527" cy="282" rx="21" ry="8" transform="rotate(-25 527 282)"
                    fill="#fff1d2" class="staff-lamp-bulb"/>
                <path d="M532 292 L532 416" class="staff-lamp-chain-shadow" data-chain-shadow/>
                <g class="staff-lamp-pull-chain" data-pull-chain tabindex="0" role="button"
                    aria-label="Tap or pull lamp chain to show staff login" aria-pressed="false">
                    <path data-chain-hit d="M528 292 L528 416" />
                    <path data-chain-string d="M528 292 L528 416" />
                    <g data-chain-links></g>
                    <circle data-chain-ball cx="528" cy="416" r="11"/>
                    <circle data-chain-ball-highlight cx="525" cy="413" r="3"/>
                </g>
                <path d="M241 484 Q305 499 370 484" fill="none" stroke="#f4d18a" stroke-opacity=".48" stroke-width="2"/>
            </svg>`;
    }

    function svgPoint(svg, clientX, clientY) {
        const matrix = svg.getScreenCTM();
        if (!matrix) return null;
        const point = svg.createSVGPoint();
        point.x = clientX;
        point.y = clientY;
        return point.matrixTransform(matrix.inverse());
    }

    function initializeLamp(stage, instanceId) {
        const scene = stage.querySelector('[data-lamp-scene]');
        const panel = stage.querySelector('[data-lamp-login]');
        if (!scene || !panel) return;

        scene.innerHTML = `${lampArtwork(instanceId)}
            <p class="staff-lamp-instruction" data-lamp-instruction aria-live="polite">
                Tap or pull the hanging chain down to turn on the staff login
            </p>`;
        const svg = scene.querySelector('svg');
        const chain = scene.querySelector('[data-pull-chain]');
        const linksGroup = scene.querySelector('[data-chain-links]');
        const chainString = scene.querySelector('[data-chain-string]');
        const chainShadow = scene.querySelector('[data-chain-shadow]');
        const hitLine = scene.querySelector('[data-chain-hit]');
        const ball = scene.querySelector('[data-chain-ball]');
        const ballHighlight = scene.querySelector('[data-chain-ball-highlight]');
        const instruction = scene.querySelector('[data-lamp-instruction]');
        const links = Array.from({ length: chainLinkCount }, () => {
            const link = document.createElementNS(svgNamespace, 'ellipse');
            link.setAttribute('class', 'staff-lamp-chain-link');
            link.setAttribute('rx', '3.2');
            link.setAttribute('ry', '4.3');
            link.style.fill = `url(#lamp-metal-${instanceId})`;
            linksGroup.appendChild(link);
            return link;
        });
        ball.style.fill = `url(#lamp-metal-${instanceId})`;

        const anchor = { x: 528, y: 292 };
        const restingLength = 124;
        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        let isOn = false;
        let isDragging = false;
        let pointerId = null;
        let activePointerType = null;
        let pointerMoved = false;
        let startClientX = 0;
        let startClientY = 0;
        let startPoint = null;
        let targetPull = 0;
        let targetSway = 0;
        let maxPull = 0;
        let pull = 0;
        let pullVelocity = 0;
        let sway = 0;
        let swayVelocity = 0;
        let previousPointerX = 0;
        let frameId = null;
        let closeTimer = null;
        let startupFlickerTimer = null;

        function drawChain() {
            const endX = anchor.x + sway;
            const endY = anchor.y + restingLength + pull;
            const controlX = anchor.x + sway * 1.6;
            const controlY = anchor.y + (endY - anchor.y) * .54;
            const pathData = `M ${anchor.x} ${anchor.y} Q ${controlX} ${controlY} ${endX} ${endY}`;
            chainString.setAttribute('d', pathData);
            hitLine.setAttribute('d', pathData);
            chainShadow.setAttribute('d', `M ${anchor.x + 4} ${anchor.y} Q ${controlX + 4} ${controlY} ${endX + 4} ${endY}`);

            links.forEach((link, index) => {
                const t = (index + 1) / (links.length + 1);
                const inverse = 1 - t;
                const x = inverse * inverse * anchor.x + 2 * inverse * t * controlX + t * t * endX;
                const y = inverse * inverse * anchor.y + 2 * inverse * t * controlY + t * t * endY;
                link.setAttribute('cx', x.toFixed(2));
                link.setAttribute('cy', y.toFixed(2));
                link.setAttribute('transform', `rotate(${(sway * t * .22).toFixed(2)} ${x.toFixed(2)} ${y.toFixed(2)})`);
            });

            ball.setAttribute('cx', endX.toFixed(2));
            ball.setAttribute('cy', endY.toFixed(2));
            ballHighlight.setAttribute('cx', (endX - 3).toFixed(2));
            ballHighlight.setAttribute('cy', (endY - 3).toFixed(2));
        }

        function setLampState(nextState) {
            if (startupFlickerTimer !== null) {
                window.clearTimeout(startupFlickerTimer);
                startupFlickerTimer = null;
                stage.classList.remove('is-startup-flicker');
            }
            if (closeTimer !== null) {
                window.clearTimeout(closeTimer);
                closeTimer = null;
            }
            isOn = nextState;
            stage.classList.toggle('is-on', isOn);
            stage.classList.toggle('is-closing', !isOn && !reducedMotion);
            if (!isOn && !reducedMotion) {
                closeTimer = window.setTimeout(() => {
                    stage.classList.remove('is-closing');
                    closeTimer = null;
                }, 2500);
            }
            chain.setAttribute('aria-pressed', String(isOn));
            chain.setAttribute('aria-label', isOn
                ? 'Tap or pull lamp chain to hide staff login'
                : 'Tap or pull lamp chain to show staff login');
            instruction.textContent = isOn
                ? 'Tap or pull the chain again to switch off and hide the login'
                : 'Tap or pull the hanging chain down to turn on the staff login';
            panel.setAttribute('aria-hidden', String(!isOn));
            panel.inert = !isOn;
        }

        function playStartupFlicker() {
            if (reducedMotion) return;
            stage.classList.add('is-startup-flicker');
            startupFlickerTimer = window.setTimeout(() => {
                stage.classList.remove('is-startup-flicker');
                startupFlickerTimer = null;
            }, 2100);
        }

        function animate(now) {
            frameId = null;
            const delta = Math.min((now - (animate.lastTime || now)) / 1000, .04);
            animate.lastTime = now;
            if (delta > 0) {
                if (isDragging) {
                    pullVelocity += (targetPull - pull) * 90 * delta - pullVelocity * 14 * delta;
                    swayVelocity += (targetSway - sway) * 70 * delta - swayVelocity * 12 * delta;
                } else {
                    pullVelocity += (-pull * 72 - pullVelocity * 13) * delta;
                    swayVelocity += (-sway * 18 - swayVelocity * (reducedMotion ? 8 : 4.8)) * delta;
                }
                pull += pullVelocity * delta;
                sway += swayVelocity * delta;
            }
            pull = Math.max(0, Math.min(88, pull));
            sway = Math.max(-34, Math.min(34, sway));
            drawChain();

            const moving = isDragging || Math.abs(pull) > .12 || Math.abs(pullVelocity) > .12 ||
                Math.abs(sway) > .12 || Math.abs(swayVelocity) > .12;
            if (moving) frameId = window.requestAnimationFrame(animate);
            else {
                pull = 0;
                pullVelocity = 0;
                sway = 0;
                swayVelocity = 0;
                drawChain();
                animate.lastTime = 0;
            }
        }

        function startAnimation() {
            if (frameId === null) frameId = window.requestAnimationFrame(animate);
        }

        function releasePull(allowTouchTap = false) {
            if (!isDragging) return;
            if (allowTouchTap && activePointerType === 'touch' && !pointerMoved && maxPull < 38) {
                maxPull = 54;
            }
            const wasValidPull = maxPull >= 38;
            isDragging = false;
            pointerId = null;
            activePointerType = null;
            pointerMoved = false;
            targetPull = 0;
            targetSway = 0;
            if (wasValidPull) {
                setLampState(!isOn);
                stage.classList.add('is-switching');
                window.setTimeout(() => stage.classList.remove('is-switching'), 220);
                pull = Math.max(pull, Math.min(maxPull, 52));
                pullVelocity = Math.max(pullVelocity, 0);
            }
            chain.classList.remove('is-grabbed');
            startAnimation();
        }

        chain.addEventListener('pointerdown', event => {
            if (isDragging || (event.pointerType === 'mouse' && event.button !== 0)) return;
            const point = svgPoint(svg, event.clientX, event.clientY);
            if (!point) return;
            event.preventDefault();
            isDragging = true;
            pointerId = event.pointerId;
            activePointerType = event.pointerType;
            pointerMoved = false;
            startClientX = event.clientX;
            startClientY = event.clientY;
            startPoint = point;
            targetPull = 0;
            targetSway = 0;
            maxPull = 0;
            previousPointerX = point.x;
            chain.classList.add('is-grabbed');
            chain.setPointerCapture(event.pointerId);
            startAnimation();
        });

        chain.addEventListener('pointermove', event => {
            if (!isDragging || event.pointerId !== pointerId) return;
            const point = svgPoint(svg, event.clientX, event.clientY);
            if (!point) return;
            if (activePointerType === 'touch' &&
                Math.hypot(event.clientX - startClientX, event.clientY - startClientY) >= 10) {
                pointerMoved = true;
            }
            const down = Math.max(0, point.y - startPoint.y);
            targetPull = Math.min(78, down);
            maxPull = Math.max(maxPull, targetPull);
            targetSway = Math.max(-27, Math.min(27, (point.x - startPoint.x) * .65));
            swayVelocity += Math.max(-12, Math.min(12, (point.x - previousPointerX) * .4));
            previousPointerX = point.x;
            startAnimation();
        });

        chain.addEventListener('pointerup', event => {
            if (event.pointerId === pointerId) releasePull(true);
        });
        chain.addEventListener('pointercancel', releasePull);
        chain.addEventListener('lostpointercapture', releasePull);
        chain.addEventListener('keydown', event => {
            if (!['Enter', ' '].includes(event.key) || isDragging) return;
            event.preventDefault();
            isDragging = true;
            targetPull = 54;
            maxPull = 54;
            chain.classList.add('is-grabbed');
            startAnimation();
            window.setTimeout(releasePull, 180);
        });

        drawChain();

        const screen = stage.closest('.screen');
        if (screen) {
            const introObserver = new MutationObserver(() => {
                if (!screen.classList.contains('active')) return;
                introObserver.disconnect();
                playStartupFlicker();
            });
            if (screen.classList.contains('active')) {
                introObserver.disconnect();
                playStartupFlicker();
            } else {
                introObserver.observe(screen, { attributes: true, attributeFilter: ['class'] });
            }
        }
    }

    document.querySelectorAll('[data-staff-lamp]').forEach((stage, index) => {
        initializeLamp(stage, `staff-${index + 1}`);
    });
})();
