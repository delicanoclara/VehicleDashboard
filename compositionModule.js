export function accelerate(speed, increaseBy) {
  return speed + increaseBy;
}

export function brake(speed, decreaseBy) {
  return Math.max(0, speed - decreaseBy);
}
