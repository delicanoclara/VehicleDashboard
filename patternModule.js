export const VehicleCounter = (() => {
  let speed = 0;
  return {
    getSpeed() { return speed; },
    setSpeed(newSpeed) { speed = newSpeed; },
    reset() { speed = 0; console.log("Speed reset."); }
  };
})();
