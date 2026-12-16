// Завдання 2: ієрархія з 4 класів (ES6 class + прототипне наслідування)
class Transport {
  constructor(brand) {
    this.brand = brand;
  }
  getInfo() {
    return `Brand: ${this.brand}`;
  }
}

class Vehicle extends Transport {
  constructor(brand, maxSpeed) {
    super(brand);
    this.maxSpeed = maxSpeed;
  }
  getInfo() {
    return `${super.getInfo()}, maxSpeed: ${this.maxSpeed} km/h`;
  }
}

class ElectricCar extends Vehicle {
  constructor(brand, maxSpeed, batteryCapacity) {
    super(brand, maxSpeed);
    this.batteryCapacity = batteryCapacity;
  }
  getInfo() {
    return `${super.getInfo()}, battery: ${this.batteryCapacity} kWh`;
  }
}

class SmartVehicle extends ElectricCar {
  constructor(brand, maxSpeed, batteryCapacity, autopilot) {
    super(brand, maxSpeed, batteryCapacity);
    this.autopilot = autopilot;
  }
  getInfo() {
    return `${super.getInfo()}, autopilot: ${this.autopilot}`;
  }
}

const vehicle = new SmartVehicle("Tesla Model 3", 260, 82, "v13");

console.log(vehicle.getInfo());
console.log("instanceof ElectricCar:", vehicle instanceof ElectricCar);
console.log("instanceof Vehicle:", vehicle instanceof Vehicle);
console.log("instanceof Transport:", vehicle instanceof Transport);
console.log(
  "Prototype chain:",
  Object.getPrototypeOf(vehicle) === SmartVehicle.prototype,
  Object.getPrototypeOf(SmartVehicle.prototype) === ElectricCar.prototype,
  Object.getPrototypeOf(ElectricCar.prototype) === Vehicle.prototype,
  Object.getPrototypeOf(Vehicle.prototype) === Transport.prototype
);