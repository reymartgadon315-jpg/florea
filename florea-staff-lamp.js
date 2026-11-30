(() => {
    const svgNamespace = 'http://www.w3.org/2000/svg';
    const chainLinkCount = 12;

    function createSoundController() {
        const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
        const preferenceKey = 'florea-staff-lamp-sound';
        const buttons = new Set();
        const activeSources = new Set();
        let available = Boolean(AudioContextConstructor);
        let enabled = available;
        let audioContext = null;
        let outputGain = null;
        let noiseBuffer = null;
        let lampIsOn = false;
        let transitionId = 0;
        let hum = null;

        try {
            enabled = available && sessionStorage.getItem(preferenceKey) !== 'off';
        } catch (error) {
            console.warn('Unable to read the lamp sound preference.', error);
        }

        function updateButton(button) {
            const label = button.querySelector('[data-lamp-sound-label]');
            const wave = button.querySelector('[data-sound-wave]');
            const mute = button.querySelector('[data-sound-mute]');
            if (label) label.textContent = !available ? 'Sound unavailable' : enabled ? 'Sound on' : 'Sound off';
            button.disabled = !available;
            button.setAttribute('aria-pressed', String(enabled));
            button.setAttribute('aria-label', !available
                ? 'Lamp sound unavailable'
                : enabled ? 'Turn lamp sound off' : 'Turn lamp sound on');
            if (wave) {
                if (enabled && available) wave.removeAttribute('hidden');
                else wave.setAttribute('hidden', '');
            }
            if (mute) {
                if (enabled && available) mute.setAttribute('hidden', '');
                else mute.removeAttribute('hidden');
            }
        }

        function updateButtons() {
            buttons.forEach(updateButton);
        }

        function savePreference() {
            try {
                sessionStorage.setItem(preferenceKey, enabled ? 'on' : 'off');
            } catch (error) {
                console.warn('Unable to save the lamp sound preference for this session.', error);
            }
        }

        function getAudioContext() {
            if (!available) throw new Error('Web Audio is not available in this browser.');
            if (!audioContext || audioContext.state === 'closed') {
                if (audioContext) {
                    activeSources.clear();
                    hum = null;
                }
                audioContext = new AudioContextConstructor();
                outputGain = audioContext.createGain();
                outputGain.gain.setValueAtTime(.72, audioContext.currentTime);
                outputGain.connect(audioContext.destination);
                noiseBuffer = null;
            }
            return audioContext;
        }

        function getNoiseBuffer(context) {
            if (noiseBuffer && noiseBuffer.sampleRate === context.sampleRate) return noiseBuffer;
            const length = Math.ceil(context.sampleRate * .18);
            noiseBuffer = context.createBuffer(1, length, context.sampleRate);
            const samples = noiseBuffer.getChannelData(0);
            for (let index = 0; index < samples.length; index += 1) {
                samples[index] = (Math.random() * 2 - 1) * .55;
            }
            return noiseBuffer;
        }

        function trackSource(source, nodes) {
            activeSources.add(source);
            source.onended = () => {
                activeSources.delete(source);
                nodes.forEach(node => node.disconnect());
            };
        }

        function createEnvelope(context, startTime, duration, peak) {
            const gain = context.createGain();
            const attack = Math.min(.003, duration / 3);
            gain.gain.setValueAtTime(.0001, startTime);
            gain.gain.exponentialRampToValueAtTime(peak, startTime + attack);
            gain.gain.exponentialRampToValueAtTime(.0001, startTime + duration);
            return gain;
        }

        function playNoise(context, startTime, duration, filterType, startFrequency, endFrequency, peak, quality) {
            const source = context.createBufferSource();
            const filter = context.createBiquadFilter();
            const envelope = createEnvelope(context, startTime, duration, peak);
            source.buffer = getNoiseBuffer(context);
            filter.type = filterType;
            filter.Q.setValueAtTime(quality, startTime);
            filter.frequency.setValueAtTime(startFrequency, startTime);
            filter.frequency.exponentialRampToValueAtTime(endFrequency, startTime + duration);
            source.connect(filter);
            filter.connect(envelope);
            envelope.connect(outputGain);
            trackSource(source, [source, filter, envelope]);
            source.start(startTime);
            source.stop(startTime + duration + .01);
        }

        function playTone(context, startTime, duration, startFrequency, endFrequency, peak, type = 'sine') {
            const oscillator = context.createOscillator();
            const envelope = createEnvelope(context, startTime, duration, peak);
            oscillator.type = type;
            oscillator.frequency.setValueAtTime(startFrequency, startTime);
            oscillator.frequency.exponentialRampToValueAtTime(endFrequency, startTime + duration);
            oscillator.connect(envelope);
            envelope.connect(outputGain);
            trackSource(oscillator, [oscillator, envelope]);
            oscillator.start(startTime);
            oscillator.stop(startTime + duration + .01);
        }

        function stopHum() {
            if (!hum || !audioContext || audioContext.state === 'closed') return;
            try {
                const now = audioContext.currentTime;
                hum.gain.gain.cancelScheduledValues(now);
                hum.gain.gain.setTargetAtTime(.0001, now, .025);
                hum.sources.forEach(source => {
                    source.stop(now + .12);
                });
                hum = null;
            } catch (error) {
                console.warn('Unable to stop the lamp hum cleanly.', error);
                hum = null;
            }
        }

        function startHum(context, startTime) {
            if (!enabled || hum) return;
            const gain = context.createGain();
            const fundamental = context.createOscillator();
            const harmonic = context.createOscillator();
            const harmonicGain = context.createGain();
            gain.gain.setValueAtTime(.0001, startTime);
            gain.gain.exponentialRampToValueAtTime(.0028, startTime + .42);
            fundamental.type = 'sine';
            fundamental.frequency.setValueAtTime(60, startTime);
            harmonic.type = 'sine';
            harmonic.frequency.setValueAtTime(120, startTime);
            harmonicGain.gain.setValueAtTime(.18, startTime);
            fundamental.connect(gain);
            harmonic.connect(harmonicGain);
            harmonicGain.connect(gain);
            gain.connect(outputGain);
            trackSource(fundamental, [fundamental, gain, harmonicGain]);
            trackSource(harmonic, [harmonic]);
            fundamental.start(startTime);
            harmonic.start(startTime);
            hum = { gain, sources: [fundamental, harmonic] };
        }

        function playSwitch(context, startTime) {
            playNoise(context, startTime, .022, 'bandpass', 2700, 1150, .16, 1.45);
            playTone(context, startTime, .034, 1450, 760, .045, 'triangle');
            playNoise(context, startTime + .004, .012, 'highpass', 3900, 2500, .035, .8);
        }

        function playActivation(context, startTime) {
            playNoise(context, startTime, .11, 'bandpass', 480, 1500, .028, .65);
        }

        function playPowerDown(context, startTime) {
            playNoise(context, startTime, .095, 'lowpass', 1050, 380, .022, .7);
            playTone(context, startTime, .12, 430, 210, .009, 'sine');
        }

        function setUnavailable(error) {
            available = false;
            enabled = false;
            transitionId += 1;
            stopHum();
            updateButtons();
            console.warn('Lamp sound is unavailable; the lamp interaction remains active.', error);
        }

        function unlockFromGesture() {
            if (!available || !enabled) return;
            try {
                const context = getAudioContext();
                if (context.state !== 'running') {
                    context.resume().catch(setUnavailable);
                }
            } catch (error) {
                setUnavailable(error);
            }
        }

        function transition(nextState) {
            lampIsOn = nextState;
            const currentTransition = ++transitionId;
            if (!nextState) stopHum();
            if (!available || !enabled) return;

            let context;
            try {
                context = getAudioContext();
            } catch (error) {
                setUnavailable(error);
                return;
            }

            const playTransition = () => {
                if (!enabled || !available || currentTransition !== transitionId ||
                    audioContext !== context || context.state !== 'running') return;
                try {
                    const now = context.currentTime;
                    playSwitch(context, now);
                    if (nextState) {
                        playActivation(context, now + .018);
                        startHum(context, now + .12);
                    } else {
                        playPowerDown(context, now + .018);
                    }
                } catch (error) {
                    setUnavailable(error);
                }
            };

            if (context.state === 'running') {
                playTransition();
            } else {
                context.resume().then(playTransition).catch(setUnavailable);
            }
        }

        async function toggle() {
            if (!available) return;
            if (enabled) {
                enabled = false;
                transitionId += 1;
                stopHum();
                savePreference();
                updateButtons();
                return;
            }

            try {
                const context = getAudioContext();
                await context.resume();
                if (context.state !== 'running') {
                    throw new Error('The browser did not activate audio after the sound-toggle gesture.');
                }
                enabled = true;
                savePreference();
                updateButtons();
                if (lampIsOn) startHum(context, context.currentTime);
            } catch (error) {
                setUnavailable(error);
            }
        }

        function attachButton(button) {
            buttons.add(button);
            updateButton(button);
            const onClick = event => {
                event.preventDefault();
                event.stopPropagation();
                toggle();
            };
            button.addEventListener('click', onClick);
            return () => {
                button.removeEventListener('click', onClick);
                buttons.delete(button);
            };
        }

        function cleanup() {
            transitionId += 1;
            stopHum();
            const context = audioContext;
            activeSources.forEach(source => {
                try {
                    source.stop();
                } catch (error) {
                    if (error.name !== 'InvalidStateError') {
                        console.warn('Unable to stop a lamp sound during cleanup.', error);
                    }
                }
            });
            activeSources.clear();
            hum = null;
            audioContext = null;
            outputGain = null;
            noiseBuffer = null;
            if (context && context.state !== 'closed') {
                context.close().catch(error => {
                    console.warn('Unable to close the lamp audio context.', error);
                });
            }
        }

        return { attachButton, cleanup, unlockFromGesture, transition };
    }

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

    function initializeLamp(stage, instanceId, soundController) {
        const scene = stage.querySelector('[data-lamp-scene]');
        const panel = stage.querySelector('[data-lamp-login]');
        if (!scene || !panel) return;

        scene.innerHTML = `${lampArtwork(instanceId)}
            <p class="staff-lamp-instruction">
                <span data-lamp-instruction aria-live="polite">Tap or pull the hanging chain down to turn on the staff login</span>
                <button class="staff-lamp-sound-toggle" type="button" data-lamp-sound-toggle aria-pressed="true">
                    <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false">
                        <path d="M3 8v4h3l4 3V5L6 8H3z"></path>
                        <path data-sound-wave d="M13 7a4 4 0 0 1 0 6m2-8a7 7 0 0 1 0 10"></path>
                        <path data-sound-mute d="m13 8 4 4m0-4-4 4" hidden></path>
                    </svg>
                    <span data-lamp-sound-label>Sound on</span>
                </button>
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
        const soundToggle = scene.querySelector('[data-lamp-sound-toggle]');
        const eventListeners = new AbortController();
        const detachSoundToggle = soundController.attachButton(soundToggle);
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
        let switchingTimer = null;
        let keyReleaseTimer = null;
        let introObserver = null;
        let destroyed = false;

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
            const stateChanged = isOn !== nextState;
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
            if (stateChanged) soundController.transition(isOn);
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
            keyReleaseTimer = null;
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
                if (switchingTimer !== null) window.clearTimeout(switchingTimer);
                switchingTimer = window.setTimeout(() => {
                    stage.classList.remove('is-switching');
                    switchingTimer = null;
                }, 220);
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
            soundController.unlockFromGesture();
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
        }, { signal: eventListeners.signal });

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
        }, { signal: eventListeners.signal });

        chain.addEventListener('pointerup', event => {
            if (event.pointerId === pointerId) releasePull(true);
        }, { signal: eventListeners.signal });
        chain.addEventListener('pointercancel', releasePull, { signal: eventListeners.signal });
        chain.addEventListener('lostpointercapture', releasePull, { signal: eventListeners.signal });
        chain.addEventListener('keydown', event => {
            if (!['Enter', ' '].includes(event.key) || isDragging || event.repeat) return;
            event.preventDefault();
            soundController.unlockFromGesture();
            isDragging = true;
            targetPull = 54;
            maxPull = 54;
            chain.classList.add('is-grabbed');
            startAnimation();
            keyReleaseTimer = window.setTimeout(releasePull, 180);
        }, { signal: eventListeners.signal });

        function destroy() {
            if (destroyed) return;
            destroyed = true;
            eventListeners.abort();
            detachSoundToggle();
            if (introObserver) introObserver.disconnect();
            [closeTimer, startupFlickerTimer, switchingTimer, keyReleaseTimer].forEach(timer => {
                if (timer !== null) window.clearTimeout(timer);
            });
            if (frameId !== null) window.cancelAnimationFrame(frameId);
        }

        drawChain();

        const screen = stage.closest('.screen');
        if (screen) {
            introObserver = new MutationObserver(() => {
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

        return destroy;
    }

    const soundController = createSoundController();
    const destroyers = Array.from(document.querySelectorAll('[data-staff-lamp]'))
        .map((stage, index) => initializeLamp(stage, `staff-${index + 1}`, soundController))
        .filter(destroy => typeof destroy === 'function');
    let destroyed = false;
    function destroyLamps() {
        if (destroyed) return;
        destroyed = true;
        destroyers.forEach(destroy => destroy());
        soundController.cleanup();
        window.removeEventListener('pagehide', destroyLamps);
    }

    window.FloreaStaffLamp = { destroy: destroyLamps };
    window.addEventListener('pagehide', destroyLamps, { once: true });
})();
