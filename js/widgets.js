// Navigation, telemetry, benchmarks and board configurator.
function initInteractiveWidgets() {
            // Mobile Nav
            const mBtn = document.getElementById('mobile-menu-btn');
            const mMenu = document.getElementById('mobile-menu');
            mBtn.addEventListener('click', () => mMenu.classList.toggle('hidden'));
            document.querySelectorAll('.mobile-link').forEach(l => l.addEventListener('click', () => mMenu.classList.add('hidden')));

            // Live Hero Telemetry Micro-Updates
            setInterval(() => {
                const temp = (45.6 + Math.random() * 1.4).toFixed(1);
                const pwr = (4.5 + Math.random() * 0.7).toFixed(1);
                document.getElementById('tel-temp').textContent = `${temp}°C`;
                document.getElementById('tel-power').textContent = `${pwr} W`;
            }, 2400);

            // Benchmark Switcher
            const benchData = {
                cpu:  { title: 'CPU Multi-Core Compute (Geekbench / Sysbench)', p5: ['2.8x Baseline', '96%'], p4: ['1.0x Baseline', '38%'], p3: ['0.35x Baseline', '15%'] },
                mem:  { title: 'LPDDR4X-4267 Memory Bandwidth (MB/s)', p5: ['17.4 GB/s', '94%'], p4: ['7.1 GB/s', '40%'], p3: ['2.4 GB/s', '14%'] },
                nvme: { title: 'PCIe 2.0 NVMe Sequential Read (MB/s)', p5: ['840 MB/s', '98%'], p4: ['310 MB/s (USB3)', '36%'], p3: ['38 MB/s (USB2)', '8%'] },
                ai:   { title: 'Edge AI Inference (MobileNetV2 FPS)', p5: ['64 FPS', '95%'], p4: ['22 FPS', '34%'], p3: ['6 FPS', '10%'] }
            };
            document.querySelectorAll('.bench-btn').forEach(btn => {
                btn.addEventListener('click', () => {
                    document.querySelectorAll('.bench-btn').forEach(b => {
                        b.className = 'bench-btn px-3.5 py-2 rounded-lg font-mono text-xs bg-carbon/80 border border-white/10 text-slate-300 hover:text-white transition-all';
                    });
                    btn.className = 'bench-btn px-3.5 py-2 rounded-lg font-mono text-xs bg-crimson text-white font-semibold transition-all';
                    const d = benchData[btn.dataset.bench];
                    document.getElementById('bench-title').textContent = d.title;
                    document.getElementById('val-pi5').textContent = d.p5[0];
                    document.getElementById('bar-pi5').style.width = d.p5[1];
                    document.getElementById('val-pi4').textContent = d.p4[0];
                    document.getElementById('bar-pi4').style.width = d.p4[1];
                    document.getElementById('val-pi3').textContent = d.p3[0];
                    document.getElementById('bar-pi3').style.width = d.p3[1];
                });
            });

            // Board Configurator
            let selectedRam = { ram: '8', price: 80 };
            const updateSummary = () => {
                const itemsEl = document.getElementById('config-items');
                let total = selectedRam.price;
                let html = `<div class="flex justify-between text-white"><span>Raspberry Pi 5 (${selectedRam.ram}GB)</span><span class="font-mono">$${selectedRam.price}</span></div>`;
                document.querySelectorAll('.addon-check:checked').forEach(chk => {
                    const p = parseInt(chk.dataset.price, 10);
                    total += p;
                    html += `<div class="flex justify-between text-slate-300"><span>${chk.dataset.name}</span><span class="font-mono text-emeraldPcb">+$${p}</span></div>`;
                });
                itemsEl.innerHTML = html;
                document.getElementById('config-total').textContent = `$${total}`;
            };

            document.querySelectorAll('.ram-btn').forEach(btn => {
                btn.addEventListener('click', () => {
                    document.querySelectorAll('.ram-btn').forEach(b => {
                        b.className = 'ram-btn p-4 rounded-xl border border-white/10 bg-carbon/80 text-left hover:border-crimson/50 transition-all';
                    });
                    btn.className = 'ram-btn p-4 rounded-xl border border-crimson bg-crimson/15 text-left shadow-[0_0_20px_rgba(225,29,72,0.2)] transition-all';
                    selectedRam = { ram: btn.dataset.ram, price: parseInt(btn.dataset.price, 10) };
                    updateSummary();
                });
            });
            document.querySelectorAll('.addon-check').forEach(c => c.addEventListener('change', updateSummary));
            document.getElementById('btn-reserve').addEventListener('click', () => {
                document.getElementById('reserve-msg').classList.remove('hidden');
            });
            updateSummary();
        }

export { initInteractiveWidgets };
