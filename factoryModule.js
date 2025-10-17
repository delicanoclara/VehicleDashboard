export function createVehicle(type, name) {
  if (type === 'car') {
    return {
      name,
      type,
      maxSpeed: 200,
      describe() {
        console.log(`${this.name} is a ${this.type} that can go up to ${this.maxSpeed} km/h.`);
      }
    };
  }

  if (type === 'motorcycle') {
    return {
      name,
      type,
      maxSpeed: 180,
      describe() {
        console.log(`${this.name} is a ${this.type} that can go up to ${this.maxSpeed} km/h.`);
      }
    };
  }

  return {
    name,
    type: 'unknown vehicle',
    maxSpeed: 100,
    describe() {
      console.log(`${this.name} is an unknown type.`);
    }
  };
}
