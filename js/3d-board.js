// Three.js board rendering, materials, textures, controls and animation.
function createPCBTexture(isThermal = false, isUnderside = false) {
            const c = document.createElement('canvas');
            c.width = 1024;
            c.height = 675;
            const ctx = c.getContext('2d');

            if (isThermal) {
                // IR Thermal Camera Heatmap centered warmly on Broadcom SoC & PMIC
                ctx.fillStyle = '#0c1445';
                ctx.fillRect(0, 0, c.width, c.height);

                const drawHeat = (x, y, r, colors) => {
                    const g = ctx.createRadialGradient(x, y, 8, x, y, r);
                    colors.forEach(([stop, col]) => g.addColorStop(stop, col));
                    ctx.fillStyle = g;
                    ctx.fillRect(0, 0, c.width, c.height);
                };
                // Broadcom SoC hotspot (center-left)
                drawHeat(440, 345, 290, [
                    [0, 'rgba(255,255,210,1)'],
                    [0.2, 'rgba(255,185,20,0.95)'],
                    [0.5, 'rgba(235,45,65,0.8)'],
                    [0.8, 'rgba(95,20,130,0.55)'],
                    [1, 'rgba(12,20,69,0)']
                ]);
                // RP1 I/O Controller warm spot
                drawHeat(675, 420, 175, [
                    [0, 'rgba(255,220,90,0.9)'],
                    [0.35, 'rgba(230,60,70,0.7)'],
                    [1, 'rgba(12,20,69,0)']
                ]);
                // PMIC near USB-C
                drawHeat(220, 560, 140, [
                    [0, 'rgba(255,190,40,0.85)'],
                    [0.5, 'rgba(190,30,90,0.5)'],
                    [1, 'rgba(12,20,69,0)']
                ]);
                return new THREE.CanvasTexture(c);
            }

            // Classic Emerald Green Solder Mask
            ctx.fillStyle = '#0c5c34';
            ctx.fillRect(0, 0, c.width, c.height);

            // Subtle fiberglass weave sheen
            ctx.fillStyle = 'rgba(255,255,255,0.02)';
            for (let y = 0; y < c.height; y += 6) ctx.fillRect(0, y, c.width, 1);
            for (let x = 0; x < c.width; x += 6) ctx.fillRect(x, 0, 1, c.height);

            // Realistic Copper Traces under Solder Mask
            ctx.strokeStyle = '#157d47';
            ctx.lineWidth = 3;
            for (let i = 0; i < 42; i++) {
                ctx.beginPath();
                const sx = 120 + (i * 19) % 780;
                const sy = 95 + ((i * 37) % 480);
                ctx.moveTo(sx, sy);
                ctx.lineTo(sx + 60, sy);
                ctx.lineTo(sx + 95, sy + (i % 2 === 0 ? 35 : -35));
                ctx.lineTo(sx + 180, sy + (i % 2 === 0 ? 35 : -35));
                ctx.stroke();
            }

            // Gold-plated vias
            for (let i = 0; i < 90; i++) {
                const vx = 70 + ((i * 97) % 880);
                const vy = 70 + ((i * 61) % 530);
                ctx.beginPath();
                ctx.arc(vx, vy, 3.2, 0, Math.PI * 2);
                ctx.fillStyle = '#d4af37';
                ctx.fill();
                ctx.beginPath();
                ctx.arc(vx, vy, 1.4, 0, Math.PI * 2);
                ctx.fillStyle = '#051c10';
                ctx.fill();
            }

            // 4 Gold-ringed Corner Mounting Holes
            const holes = [[58, 58], [760, 58], [58, 617], [760, 617]];
            holes.forEach(([hx, hy]) => {
                ctx.beginPath();
                ctx.arc(hx, hy, 28, 0, Math.PI * 2);
                ctx.fillStyle = '#d4af37';
                ctx.fill();
                ctx.beginPath();
                ctx.arc(hx, hy, 16, 0, Math.PI * 2);
                ctx.fillStyle = '#080a0f';
                ctx.fill();
            });

            if (!isUnderside) {
                // Crisp White Silkscreen Outlines & Labels
                ctx.strokeStyle = 'rgba(255,255,255,0.85)';
                ctx.lineWidth = 2.5;
                ctx.strokeRect(20, 20, c.width - 40, c.height - 40);

                ctx.fillStyle = '#f8fafc';
                ctx.font = 'bold 28px "Space Grotesk", sans-serif';
                ctx.fillText('RASPBERRY PI 5', 345, 215);
                ctx.font = '600 15px "JetBrains Mono", monospace';
                ctx.fillText('MODEL B  •  8GB LPDDR4X', 348, 240);

                ctx.font = 'bold 16px "JetBrains Mono", monospace';
                ctx.fillText('GPIO 40-PIN (J8)', 260, 128);
                ctx.fillText('PCIE', 42, 355);
                ctx.fillText('USB-C PWR', 110, 635);
                ctx.fillText('HDMI0', 310, 635);
                ctx.fillText('HDMI1', 465, 635);
                ctx.fillText('DISP/CAM', 610, 560);
            } else {
                ctx.fillStyle = 'rgba(255,255,255,0.75)';
                ctx.font = 'bold 22px "JetBrains Mono", monospace';
                ctx.fillText('MICROSD CARD SLOT', 48, 345);
                ctx.font = '15px "JetBrains Mono", monospace';
                ctx.fillText('DESIGNED IN THE UK • FCC / CE', 340, 620);
            }

            const tex = new THREE.CanvasTexture(c);
            tex.anisotropy = 8;
            return tex;
        }

        function createChipLabelTexture(title, subtitle, bg = '#cbd5e1', fg = '#1e293b') {
            const c = document.createElement('canvas');
            c.width = 512;
            c.height = 512;
            const ctx = c.getContext('2d');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, 512, 512);
            ctx.strokeStyle = 'rgba(0,0,0,0.18)';
            ctx.lineWidth = 10;
            ctx.strokeRect(18, 18, 476, 476);
            ctx.fillStyle = fg;
            ctx.font = 'bold 46px "Space Grotesk", sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(title, 256, 235);
            ctx.font = '600 28px "JetBrains Mono", monospace';
            ctx.fillText(subtitle, 256, 290);
            return new THREE.CanvasTexture(c);
        }

        /* =========================================================================
           2. THREE.JS INTERACTIVE 3D RASPBERRY PI 5 BOARD
           ========================================================================= */
        function initRaspberryPi3D() {
            const container = document.getElementById('pi-canvas-container');
            if (!container || typeof THREE === 'undefined') return;

            const scene = new THREE.Scene();
            const camera = new THREE.PerspectiveCamera(40, container.clientWidth / container.clientHeight, 0.1, 100);
            camera.position.set(0, 5.2, 11.2);

            const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
            renderer.setSize(container.clientWidth, container.clientHeight);
            renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
            renderer.toneMapping = THREE.ACESFilmicToneMapping;
            renderer.toneMappingExposure = 1.15;
            container.appendChild(renderer.domElement);

            // Studio Lighting Setup
            scene.add(new THREE.AmbientLight(0xdbeafe, 0.75));
            const keyLight = new THREE.DirectionalLight(0xffffff, 1.45);
            keyLight.position.set(7, 12, 8);
            scene.add(keyLight);

            const crimsonRim = new THREE.PointLight(0xe11d48, 2.2, 26);
            crimsonRim.position.set(-7, 4, -5);
            scene.add(crimsonRim);

            const emeraldRim = new THREE.PointLight(0x10b981, 2.0, 26);
            emeraldRim.position.set(7, -3, 5);
            scene.add(emeraldRim);

            // Subtle Floating Grid Floor
            const grid = new THREE.GridHelper(22, 24, 0x10b981, 0x1e293b);
            grid.position.y = -2.4;
            grid.material.opacity = 0.22;
            grid.material.transparent = true;
            scene.add(grid);

            // Main Board Root Group
            const boardRoot = new THREE.Group();
            scene.add(boardRoot);

            // Textures & Materials
            const pcbTopTex = createPCBTexture(false, false);
            const pcbBotTex = createPCBTexture(false, true);
            const pcbThermalTex = createPCBTexture(true, false);
            const socTex = createChipLabelTexture('BROADCOM', 'BCM2712', '#d4d8df', '#334155');
            const rp1Tex = createChipLabelTexture('RP1', 'I/O CTRL', '#1e293b', '#94a3b8');
            const ramTex = createChipLabelTexture('LPDDR4X', '8GB', '#171c26', '#94a3b8');

            const pcbMatTop = new THREE.MeshStandardMaterial({ map: pcbTopTex, roughness: 0.38, metalness: 0.15 });
            const pcbMatBot = new THREE.MeshStandardMaterial({ map: pcbBotTex, roughness: 0.42, metalness: 0.15 });
            const pcbEdgeMat = new THREE.MeshStandardMaterial({ color: 0x0b4f2d, roughness: 0.5, metalness: 0.1 });
            const metalPortMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.88, roughness: 0.22 });
            const goldPinMat = new THREE.MeshStandardMaterial({ color: 0xf5c542, metalness: 0.92, roughness: 0.18 });
            const blackPlasticMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.55, metalness: 0.1 });
            const blueTongueMat = new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.35 });
            const socMat = new THREE.MeshStandardMaterial({ map: socTex, metalness: 0.82, roughness: 0.24 });
            const rp1Mat = new THREE.MeshStandardMaterial({ map: rp1Tex, roughness: 0.45, metalness: 0.2 });
            const ramMat = new THREE.MeshStandardMaterial({ map: ramTex, roughness: 0.45, metalness: 0.2 });
            const wireMat = new THREE.MeshBasicMaterial({ color: 0x10b981, wireframe: true, transparent: true, opacity: 0.45 });

            // Track meshes for shader switching & exploded view
            const originalMaterials = new Map();
            const explodables = [];
            const registerMesh = (mesh) => {
                originalMaterials.set(mesh, mesh.material);
                return mesh;
            };
            const registerExplodable = (obj, offsetY) => {
                explodables.push({ obj, baseY: obj.position.y, offsetY });
            };

            // 1. Rounded-Corner Emerald PCB (8.5 x 5.6 x 0.16)
            const pcbW = 8.5, pcbH = 5.6, pcbT = 0.16;
            const pcbBody = registerMesh(new THREE.Mesh(
                new THREE.BoxGeometry(pcbW, pcbT, pcbH),
                [pcbEdgeMat, pcbEdgeMat, pcbMatTop, pcbMatBot, pcbEdgeMat, pcbEdgeMat]
            ));
            boardRoot.add(pcbBody);

            // 2. 40-Pin GPIO Header (Top Edge)
            const gpioGroup = new THREE.Group();
            gpioGroup.position.set(-0.35, pcbT / 2, -pcbH / 2 + 0.45);
            const shroud = registerMesh(new THREE.Mesh(new THREE.BoxGeometry(5.1, 0.22, 0.52), blackPlasticMat));
            shroud.position.y = 0.11;
            gpioGroup.add(shroud);

            const pinGeo = new THREE.BoxGeometry(0.06, 0.62, 0.06);
            for (let col = 0; col < 20; col++) {
                for (let row = 0; row < 2; row++) {
                    const pin = registerMesh(new THREE.Mesh(pinGeo, goldPinMat));
                    pin.position.set(-2.375 + col * 0.25, 0.34, row === 0 ? -0.12 : 0.12);
                    gpioGroup.add(pin);
                }
            }
            boardRoot.add(gpioGroup);
            registerExplodable(gpioGroup, 1.5);

            // 3. Right-Edge Shielded Metal Ports (GbE + Dual USB 3.0 + Dual USB 2.0)
            const portsGroup = new THREE.Group();
            portsGroup.position.set(pcbW / 2 - 0.65, pcbT / 2, 0);

            // Gigabit Ethernet RJ45
            const eth = registerMesh(new THREE.Mesh(new THREE.BoxGeometry(1.65, 1.12, 1.35), metalPortMat));
            eth.position.set(0.15, 0.56, 1.65);
            portsGroup.add(eth);
            // Tiny GbE LEDs
            const gbeGreen = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.12, 0.12), new THREE.MeshBasicMaterial({ color: 0x10b981 }));
            gbeGreen.position.set(0.98, 0.95, 1.18);
            portsGroup.add(gbeGreen);
            const gbeAmber = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.12, 0.12), new THREE.MeshBasicMaterial({ color: 0xf59e0b }));
            gbeAmber.position.set(0.98, 0.95, 2.12);
            portsGroup.add(gbeAmber);

            // Dual Stacked USB 3.0 (Blue Tongues)
            const usb3 = registerMesh(new THREE.Mesh(new THREE.BoxGeometry(1.45, 1.25, 1.15), metalPortMat));
            usb3.position.set(0.12, 0.625, 0.05);
            portsGroup.add(usb3);
            const tongue3a = registerMesh(new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.14, 0.85), blueTongueMat));
            tongue3a.position.set(0.84, 0.92, 0.05);
            portsGroup.add(tongue3a);
            const tongue3b = registerMesh(new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.14, 0.85), blueTongueMat));
            tongue3b.position.set(0.84, 0.34, 0.05);
            portsGroup.add(tongue3b);

            // Dual Stacked USB 2.0 (Black Tongues)
            const usb2 = registerMesh(new THREE.Mesh(new THREE.BoxGeometry(1.45, 1.25, 1.15), metalPortMat));
            usb2.position.set(0.12, 0.625, -1.55);
            portsGroup.add(usb2);
            const tongue2a = registerMesh(new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.14, 0.85), blackPlasticMat));
            tongue2a.position.set(0.84, 0.92, -1.55);
            portsGroup.add(tongue2a);

            boardRoot.add(portsGroup);
            registerExplodable(portsGroup, 1.1);

            // 4. Bottom-Edge Ports (USB-C, Dual Micro-HDMI, MIPI DSI/CSI) + Left PCIe FPC
            const usbc = registerMesh(new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.32, 0.7), metalPortMat));
            usbc.position.set(-2.95, pcbT / 2 + 0.16, pcbH / 2 - 0.2);
            boardRoot.add(usbc);

            const hdmi0 = registerMesh(new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.28, 0.62), metalPortMat));
            hdmi0.position.set(-1.35, pcbT / 2 + 0.14, pcbH / 2 - 0.18);
            boardRoot.add(hdmi0);

            const hdmi1 = registerMesh(new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.28, 0.62), metalPortMat));
            hdmi1.position.set(-0.05, pcbT / 2 + 0.14, pcbH / 2 - 0.18);
            boardRoot.add(hdmi1);

            // MIPI Ribbon Connectors
            for (let i = 0; i < 2; i++) {
                const mipi = registerMesh(new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.45, 1.15), blackPlasticMat));
                mipi.position.set(1.15 + i * 0.45, pcbT / 2 + 0.225, 1.5);
                boardRoot.add(mipi);
            }

            // Left-edge PCIe FPC Connector
            const pcie = registerMesh(new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.32, 1.45), blackPlasticMat));
            pcie.position.set(-pcbW / 2 + 0.38, pcbT / 2 + 0.16, 0.15);
            boardRoot.add(pcie);

            // 5. Surface Components: Broadcom SoC, LPDDR4X RAM, RP1, Wi-Fi RF Shield
            const socMesh = registerMesh(new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.22, 1.45), socMat));
            socMesh.position.set(-0.65, pcbT / 2 + 0.11, 0.15);
            boardRoot.add(socMesh);
            registerExplodable(socMesh, 2.0);

            const ramMesh = registerMesh(new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.16, 1.35), ramMat));
            ramMesh.position.set(0.85, pcbT / 2 + 0.08, -0.35);
            boardRoot.add(ramMesh);
            registerExplodable(ramMesh, 1.4);

            const rp1Mesh = registerMesh(new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.15, 0.95), rp1Mat));
            rp1Mesh.position.set(1.55, pcbT / 2 + 0.075, 0.85);
            boardRoot.add(rp1Mesh);
            registerExplodable(rp1Mesh, 1.2);

            const rfShield = registerMesh(new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.28, 1.15), metalPortMat));
            rfShield.position.set(-2.95, pcbT / 2 + 0.14, -1.35);
            boardRoot.add(rfShield);
            registerExplodable(rfShield, 1.7);

            // Tactile Power Button & Animated Status LEDs (Red PWR + Blinking Green ACT)
            const pwrBtn = registerMesh(new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.18, 0.28), blackPlasticMat));
            pwrBtn.position.set(-pcbW / 2 + 0.25, pcbT / 2 + 0.09, 1.85);
            boardRoot.add(pwrBtn);

            const pwrLedMat = new THREE.MeshBasicMaterial({ color: 0xe11d48 });
            const pwrLed = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.08, 0.14), pwrLedMat);
            pwrLed.position.set(-pcbW / 2 + 0.35, pcbT / 2 + 0.05, 2.25);
            boardRoot.add(pwrLed);

            const actLedMat = new THREE.MeshBasicMaterial({ color: 0x10b981 });
            const actLed = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.08, 0.14), actLedMat);
            actLed.position.set(-pcbW / 2 + 0.58, pcbT / 2 + 0.05, 2.25);
            boardRoot.add(actLed);

            // 6. Underside Detail: Metallic MicroSD Card Slot + Inserted MicroSD Card
            const sdGroup = new THREE.Group();
            sdGroup.position.set(-pcbW / 2 + 0.72, -pcbT / 2 - 0.09, 0.1);
            const sdSlot = registerMesh(new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.16, 1.15), metalPortMat));
            sdGroup.add(sdSlot);
            const sdCard = registerMesh(new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.08, 0.85), blackPlasticMat));
            sdCard.position.set(-0.45, -0.02, 0);
            sdGroup.add(sdCard);
            boardRoot.add(sdGroup);
            registerExplodable(sdGroup, -1.4);

            // Interactive Orbit, Zoom, Auto-Rotate & Focus Preset State
            let isDragging = false;
            let autoRotate = true;
            let isExploded = false;
            let explodeProgress = 0;
            let prevPtr = { x: 0, y: 0 };
            let targetRot = { x: 0.42, y: -0.45 };
            let targetCamZ = 11.2;

            const onDown = (x, y) => { isDragging = true; prevPtr = { x, y }; };
            const onMove = (x, y) => {
                if (!isDragging) return;
                targetRot.y += (x - prevPtr.x) * 0.008;
                targetRot.x = Math.max(-1.6, Math.min(1.6, targetRot.x + (y - prevPtr.y) * 0.008));
                prevPtr = { x, y };
            };
            const onUp = () => { isDragging = false; };

            container.addEventListener('mousedown', e => onDown(e.clientX, e.clientY));
            window.addEventListener('mousemove', e => onMove(e.clientX, e.clientY));
            window.addEventListener('mouseup', onUp);
            container.addEventListener('touchstart', e => { if (e.touches.length === 1) onDown(e.touches[0].clientX, e.touches[0].clientY); }, { passive: true });
            window.addEventListener('touchmove', e => { if (e.touches.length === 1) onMove(e.touches[0].clientX, e.touches[0].clientY); }, { passive: true });
            window.addEventListener('touchend', onUp);

            // Zoom Controls
            document.getElementById('btn-zoom-in').addEventListener('click', () => { targetCamZ = Math.max(5.5, targetCamZ - 1.4); });
            document.getElementById('btn-zoom-out').addEventListener('click', () => { targetCamZ = Math.min(16, targetCamZ + 1.4); });

            // Auto-Rotate Toggle
            const btnAuto = document.getElementById('btn-autorotate');
            btnAuto.addEventListener('click', () => {
                autoRotate = !autoRotate;
                btnAuto.textContent = autoRotate ? 'Auto-Spin: ON' : 'Auto-Spin: OFF';
                btnAuto.className = autoRotate
                    ? 'px-3 py-1.5 rounded-lg bg-emeraldPcb/20 border border-emeraldPcb/50 text-emeraldPcb font-mono text-xs hover:bg-emeraldPcb/30 transition-all'
                    : 'px-3 py-1.5 rounded-lg bg-carbon/80 border border-white/15 text-slate-400 font-mono text-xs hover:text-white transition-all';
            });

            // Exploded View Toggle
            const btnExplode = document.getElementById('btn-explode');
            const explodeDot = document.getElementById('explode-dot');
            btnExplode.addEventListener('click', () => {
                isExploded = !isExploded;
                explodeDot.className = isExploded ? 'w-2 h-2 rounded-full bg-crimson led-pulse' : 'w-2 h-2 rounded-full bg-slate-500';
            });

            // Material / Shader Mode Switcher
            const thermalPcbMat = new THREE.MeshBasicMaterial({ map: pcbThermalTex });
            const thermalHotMat = new THREE.MeshBasicMaterial({ color: 0xffd166 });
            const thermalCoolMat = new THREE.MeshBasicMaterial({ color: 0x3b1d7a });

            document.querySelectorAll('.shader-btn').forEach(btn => {
                btn.addEventListener('click', () => {
                    document.querySelectorAll('.shader-btn').forEach(b => {
                        b.className = 'shader-btn px-3 py-1.5 rounded-lg font-mono text-xs text-slate-400 hover:text-white transition-all';
                    });
                    btn.className = 'shader-btn px-3 py-1.5 rounded-lg font-mono text-xs bg-white/15 text-white transition-all';

                    const mode = btn.dataset.shader;
                    originalMaterials.forEach((origMat, mesh) => {
                        if (mode === 'studio') {
                            mesh.material = origMat;
                        } else if (mode === 'wireframe') {
                            mesh.material = wireMat;
                        } else if (mode === 'thermal') {
                            if (mesh === pcbBody) mesh.material = thermalPcbMat;
                            else if (mesh === socMesh || mesh === rp1Mesh) mesh.material = thermalHotMat;
                            else mesh.material = thermalCoolMat;
                        }
                    });
                });
            });

            // Camera Focus Presets + HUD Update
            const focusPresets = {
                full:  { rotX: 0.42, rotY: -0.45, z: 11.2, tag: 'FULL BOARD OVERVIEW', badge: '85 × 56 mm', title: 'Raspberry Pi 5 Model B', desc: 'High-density emerald PCB featuring Broadcom BCM2712 SoC, RP1 southbridge, 40-pin GPIO, dual 4K HDMI, Gigabit Ethernet, and underside microSD slot.' },
                soc:   { rotX: 0.95, rotY: 0.15,  z: 6.4,  tag: 'MAIN SILICON', badge: '16nm FINFET', title: 'Broadcom BCM2712 SoC', desc: 'Quad-core 64-bit Arm Cortex-A76 @ 2.4GHz with integrated metallic heat spreader and VideoCore VII 800MHz GPU.' },
                gpio:  { rotX: 0.72, rotY: 0.0,   z: 7.4,  tag: 'EXPANSION HEADER', badge: '2×20 GOLD', title: '40-Pin GPIO Header (J8)', desc: 'Full 3.3V logic header driven by the RP1 I/O controller supporting I2C, SPI, UART, PWM, and high-speed PIO.' },
                ports: { rotX: 0.35, rotY: -1.35, z: 7.6,  tag: 'HIGH-SPEED I/O', badge: '5 Gbps USB', title: 'USB 3.0 & Gigabit Ethernet', desc: 'Dual simultaneous 5Gbps USB 3.0 ports, dual USB 2.0 ports, and Gigabit Ethernet with PoE+ HAT support.' },
                rf:    { rotX: 0.65, rotY: 0.85,  z: 6.8,  tag: 'WIRELESS SUBSYSTEM', badge: 'Wi-Fi 5 / BT 5.0', title: 'Dual-Band RF Shield Canister', desc: 'EMI-shielded 2.4GHz & 5.0GHz 802.11ac Wi-Fi and Bluetooth 5.0 / BLE module with onboard PCB antenna.' },
                sd:    { rotX: -1.35, rotY: 0.45, z: 7.5,  tag: 'UNDERSIDE STORAGE', badge: 'SDR104', title: 'High-Speed MicroSD Slot', desc: 'Spring-loaded metallic underside microSD card slot supporting SDR104 high-speed mode for OS boot.' }
            };

            document.querySelectorAll('.focus-btn').forEach(btn => {
                btn.addEventListener('click', () => {
                    document.querySelectorAll('.focus-btn').forEach(b => {
                        b.className = 'focus-btn px-3 py-1.5 rounded-lg font-mono text-xs glass-card text-slate-300 hover:text-white transition-all';
                    });
                    btn.className = 'focus-btn px-3 py-1.5 rounded-lg font-mono text-xs bg-emeraldPcb/20 border border-emeraldPcb text-emeraldPcb transition-all';

                    const p = focusPresets[btn.dataset.focus];
                    targetRot.x = p.rotX;
                    targetRot.y = p.rotY;
                    targetCamZ = p.z;
                    document.getElementById('hud-tag').textContent = p.tag;
                    document.getElementById('hud-badge').textContent = p.badge;
                    document.getElementById('hud-title').textContent = p.title;
                    document.getElementById('hud-desc').textContent = p.desc;
                });
            });

            // Responsive Resize
            window.addEventListener('resize', () => {
                camera.aspect = container.clientWidth / container.clientHeight;
                camera.updateProjectionMatrix();
                renderer.setSize(container.clientWidth, container.clientHeight);
            });

            // 60FPS Render Loop
            const clock = new THREE.Clock();
            function animate() {
                requestAnimationFrame(animate);
                const t = clock.getElapsedTime();

                if (autoRotate && !isDragging) targetRot.y += 0.0045;

                boardRoot.rotation.x += (targetRot.x - boardRoot.rotation.x) * 0.08;
                boardRoot.rotation.y += (targetRot.y - boardRoot.rotation.y) * 0.08;
                boardRoot.position.y = Math.sin(t * 1.6) * 0.12;
                camera.position.z += (targetCamZ - camera.position.z) * 0.07;
                camera.lookAt(0, 0, 0);

                // Smooth Exploded View Interpolation
                const targetExp = isExploded ? 1 : 0;
                explodeProgress += (targetExp - explodeProgress) * 0.09;
                explodables.forEach(item => {
                    item.obj.position.y = item.baseY + item.offsetY * explodeProgress;
                });

                // Blinking Green ACT LED
                actLedMat.color.setHex(Math.sin(t * 9) > 0.2 ? 0x10b981 : 0x064e3b);

                renderer.render(scene, camera);
            }
            animate();
        }

        /* =========================================================================
           3. INTERACTIVE 40-PIN GPIO PINOUT EXPLORER
           ========================================================================= */

export { initRaspberryPi3D };
