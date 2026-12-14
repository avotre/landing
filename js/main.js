// Application entry point.
import { initRaspberryPi3D } from './3d-board.js';
import { initGPIOExplorer } from './gpio.js';
import { initInteractiveWidgets } from './widgets.js';

window.addEventListener('load', () => {
    initRaspberryPi3D();
    initGPIOExplorer();
    initInteractiveWidgets();
});
