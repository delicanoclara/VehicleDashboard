import { registerEvent } from './eventModule.js';
import { accelerate, brake } from './compositionModule.js';
import { createVehicle } from './factoryModule.js';
import { EventEmitter } from './observerModule.js';
import { VehicleCounter } from './patternModule.js';

const eventBus = new EventEmitter();
const vehicle = createVehicle('car', 'Toyota');
vehicle.describe();

const speedDisplay = document.getElementById('speedDisplay');

// Event listeners
registerEvent('btnStart', () => eventBus.emit('start'));
registerEvent('btnAccelerate', () => eventBus.emit('accelerate'));
registerEvent('btnBrake', () => eventBus.emit('brake'));
registerEvent('btnStop', () => eventBus.emit('stop'));

// Observer pattern
eventBus.on('start', () => {
  VehicleCounter.reset();
  speedDisplay.textContent = "Speed: 0 km/h";
  console.log(`${vehicle.name} engine started.`);
});

eventBus.on('accelerate', () => {
  const newSpeed = accelerate(VehicleCounter.getSpeed(), 20);
  if (newSpeed <= vehicle.maxSpeed) {
    VehicleCounter.setSpeed(newSpeed);
    speedDisplay.textContent = `Speed: ${newSpeed} km/h`;
    console.log(`Accelerating... Speed is now ${newSpeed} km/h`);
  } else {
    console.log("Max speed reached!");
  }
});

eventBus.on('brake', () => {
  const newSpeed = brake(VehicleCounter.getSpeed(), 10);
  VehicleCounter.setSpeed(newSpeed);
  speedDisplay.textContent = `Speed: ${newSpeed} km/h`;
  console.log(`Braking... Speed is now ${newSpeed} km/h`);
});

eventBus.on('stop', () => {
  VehicleCounter.reset();
  speedDisplay.textContent = "Speed: 0 km/h";
  console.log(`${vehicle.name} engine stopped.`);
});
