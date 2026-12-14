// GPIO pin data, rendering, filtering and pin inspector.
function initGPIOExplorer() {
            const pins = [
                { p: 1,  name: '3V3 Power', bcm: 'PWR', type: 'POWER', volt: '3.3V Rail', fn: '3.3V regulated power supply rail (max ~500mA).' },
                { p: 2,  name: '5V Power',  bcm: 'PWR', type: 'POWER', volt: '5.0V Rail', fn: '5V power directly connected to USB-C input rail.' },
                { p: 3,  name: 'GPIO 2',    bcm: 'GPIO 2', type: 'I2C', volt: '3.3V Logic', fn: 'SDA1 (I2C1 Data) • 1.8 kΩ internal pull-up.' },
                { p: 4,  name: '5V Power',  bcm: 'PWR', type: 'POWER', volt: '5.0V Rail', fn: '5V power directly connected to USB-C input rail.' },
                { p: 5,  name: 'GPIO 3',    bcm: 'GPIO 3', type: 'I2C', volt: '3.3V Logic', fn: 'SCL1 (I2C1 Clock) • 1.8 kΩ internal pull-up.' },
                { p: 6,  name: 'Ground',    bcm: 'GND', type: 'GND', volt: '0V', fn: 'Common ground reference.' },
                { p: 7,  name: 'GPIO 4',    bcm: 'GPIO 4', type: 'GPIO', volt: '3.3V Logic', fn: 'GPCLK0 • 1-Wire default data pin.' },
                { p: 8,  name: 'GPIO 14',   bcm: 'GPIO 14', type: 'UART', volt: '3.3V Logic', fn: 'UART0 TXD (Serial Transmit).' },
                { p: 9,  name: 'Ground',    bcm: 'GND', type: 'GND', volt: '0V', fn: 'Common ground reference.' },
                { p: 10, name: 'GPIO 15',   bcm: 'GPIO 15', type: 'UART', volt: '3.3V Logic', fn: 'UART0 RXD (Serial Receive).' },
                { p: 11, name: 'GPIO 17',   bcm: 'GPIO 17', type: 'GPIO', volt: '3.3V Logic', fn: 'General purpose I/O • SPI1 CE1.' },
                { p: 12, name: 'GPIO 18',   bcm: 'GPIO 18', type: 'PWM', volt: '3.3V Logic', fn: 'PCM CLK • Hardware PWM0.' },
                { p: 13, name: 'GPIO 27',   bcm: 'GPIO 27', type: 'GPIO', volt: '3.3V Logic', fn: 'General purpose I/O.' },
                { p: 14, name: 'Ground',    bcm: 'GND', type: 'GND', volt: '0V', fn: 'Common ground reference.' },
                { p: 15, name: 'GPIO 22',   bcm: 'GPIO 22', type: 'GPIO', volt: '3.3V Logic', fn: 'General purpose I/O.' },
                { p: 16, name: 'GPIO 23',   bcm: 'GPIO 23', type: 'GPIO', volt: '3.3V Logic', fn: 'General purpose I/O.' },
                { p: 17, name: '3V3 Power', bcm: 'PWR', type: 'POWER', volt: '3.3V Rail', fn: '3.3V regulated power supply rail.' },
                { p: 18, name: 'GPIO 24',   bcm: 'GPIO 24', type: 'GPIO', volt: '3.3V Logic', fn: 'General purpose I/O.' },
                { p: 19, name: 'GPIO 10',   bcm: 'GPIO 10', type: 'SPI', volt: '3.3V Logic', fn: 'SPI0 MOSI (Master Out Slave In).' },
                { p: 20, name: 'Ground',    bcm: 'GND', type: 'GND', volt: '0V', fn: 'Common ground reference.' },
                { p: 21, name: 'GPIO 9',    bcm: 'GPIO 9', type: 'SPI', volt: '3.3V Logic', fn: 'SPI0 MISO (Master In Slave Out).' },
                { p: 22, name: 'GPIO 25',   bcm: 'GPIO 25', type: 'GPIO', volt: '3.3V Logic', fn: 'General purpose I/O.' },
                { p: 23, name: 'GPIO 11',   bcm: 'GPIO 11', type: 'SPI', volt: '3.3V Logic', fn: 'SPI0 SCLK (Serial Clock).' },
                { p: 24, name: 'GPIO 8',    bcm: 'GPIO 8', type: 'SPI', volt: '3.3V Logic', fn: 'SPI0 CE0 (Chip Enable 0).' },
                { p: 25, name: 'Ground',    bcm: 'GND', type: 'GND', volt: '0V', fn: 'Common ground reference.' },
                { p: 26, name: 'GPIO 7',    bcm: 'GPIO 7', type: 'SPI', volt: '3.3V Logic', fn: 'SPI0 CE1 (Chip Enable 1).' },
                { p: 27, name: 'ID_SD',     bcm: 'GPIO 0', type: 'I2C', volt: '3.3V Logic', fn: 'I2C0 SDA (HAT EEPROM ID).' },
                { p: 28, name: 'ID_SC',     bcm: 'GPIO 1', type: 'I2C', volt: '3.3V Logic', fn: 'I2C0 SCL (HAT EEPROM ID).' },
                { p: 29, name: 'GPIO 5',    bcm: 'GPIO 5', type: 'GPIO', volt: '3.3V Logic', fn: 'General purpose I/O.' },
                { p: 30, name: 'Ground',    bcm: 'GND', type: 'GND', volt: '0V', fn: 'Common ground reference.' },
                { p: 31, name: 'GPIO 6',    bcm: 'GPIO 6', type: 'GPIO', volt: '3.3V Logic', fn: 'General purpose I/O.' },
                { p: 32, name: 'GPIO 12',   bcm: 'GPIO 12', type: 'PWM', volt: '3.3V Logic', fn: 'Hardware PWM0.' },
                { p: 33, name: 'GPIO 13',   bcm: 'GPIO 13', type: 'PWM', volt: '3.3V Logic', fn: 'Hardware PWM1.' },
                { p: 34, name: 'Ground',    bcm: 'GND', type: 'GND', volt: '0V', fn: 'Common ground reference.' },
                { p: 35, name: 'GPIO 19',   bcm: 'GPIO 19', type: 'PWM', volt: '3.3V Logic', fn: 'PCM FS • Hardware PWM1 • SPI1 MISO.' },
                { p: 36, name: 'GPIO 16',   bcm: 'GPIO 16', type: 'GPIO', volt: '3.3V Logic', fn: 'General purpose I/O • SPI1 CE2.' },
                { p: 37, name: 'GPIO 26',   bcm: 'GPIO 26', type: 'GPIO', volt: '3.3V Logic', fn: 'General purpose I/O.' },
                { p: 38, name: 'GPIO 20',   bcm: 'GPIO 20', type: 'SPI', volt: '3.3V Logic', fn: 'PCM DIN • SPI1 MOSI.' },
                { p: 39, name: 'Ground',    bcm: 'GND', type: 'GND', volt: '0V', fn: 'Common ground reference.' },
                { p: 40, name: 'GPIO 21',   bcm: 'GPIO 21', type: 'SPI', volt: '3.3V Logic', fn: 'PCM DOUT • SPI1 SCLK.' }
            ];

            const colorMap = {
                POWER: 'bg-rose-500 border-rose-300',
                GND:   'bg-slate-600 border-slate-400',
                I2C:   'bg-sky-500 border-sky-300',
                SPI:   'bg-violet-500 border-violet-300',
                UART:  'bg-amber-500 border-amber-300',
                PWM:   'bg-pink-500 border-pink-300',
                GPIO:  'bg-emeraldPcb border-emerald-300'
            };

            const grid = document.getElementById('gpio-grid');
            const evenPins = pins.filter(x => x.p % 2 === 0);
            const oddPins  = pins.filter(x => x.p % 2 === 1);

            const selectPin = (pin) => {
                document.getElementById('pin-phys').textContent = `Pin ${pin.p}`;
                document.getElementById('pin-bcm').textContent = pin.bcm;
                document.getElementById('pin-volt').textContent = pin.volt;
                document.getElementById('pin-funcs').textContent = pin.fn;
                document.getElementById('pin-type-badge').textContent = pin.type;
            };

            const renderRow = (list) => {
                const row = document.createElement('div');
                row.className = 'grid grid-cols-20 gap-1.5';
                row.style.gridTemplateColumns = 'repeat(20, minmax(0, 1fr))';
                list.forEach(pin => {
                    const btn = document.createElement('button');
                    btn.dataset.type = pin.type;
                    btn.title = `Pin ${pin.p}: ${pin.name}`;
                    btn.className = `pin-dot h-8 rounded-full border-2 flex items-center justify-center font-mono text-[10px] font-bold text-white shadow ${colorMap[pin.type]}`;
                    btn.textContent = pin.p;
                    btn.addEventListener('mouseenter', () => selectPin(pin));
                    btn.addEventListener('click', () => selectPin(pin));
                    row.appendChild(btn);
                });
                return row;
            };

            grid.appendChild(renderRow(evenPins));
            grid.appendChild(renderRow(oddPins));

            // Protocol Filter Buttons
            document.querySelectorAll('.gpio-filter').forEach(btn => {
                btn.addEventListener('click', () => {
                    const filter = btn.dataset.filter;
                    document.querySelectorAll('.pin-dot').forEach(dot => {
                        const match = filter === 'ALL' || dot.dataset.type === filter;
                        dot.style.opacity = match ? '1' : '0.18';
                    });
                });
            });
        }

        /* =========================================================================
           4. BENCHMARKS, LIVE TELEMETRY & BOARD CONFIGURATOR
           ========================================================================= */

export { initGPIOExplorer };
