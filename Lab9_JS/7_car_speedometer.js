// ДЗ (Lec7): об'єкт car, методи через Object.defineProperties та ланцюжковий виклик
const car = {
  speedometer: 0
};

Object.defineProperties(car, {
  setSpeedometer: {
    value: function (speed) {
      this.speedometer = speed;
      return this;
    },
    enumerable: true,
    configurable: true
  },
  getSpeedometer: {
    value: function () {
      return this.speedometer;
    },
    enumerable: true,
    configurable: true
  },
  clearSpeedometr: {
    value: function () {
      this.speedometer = 0;
      return this;
    },
    enumerable: true,
    configurable: true
  },
  setSpeed: {
    value: function (speed) {
      this.speedometer = speed;
      return this;
    },
    enumerable: true,
    configurable: true
  },
  getSpeed: {
    value: function () {
      console.log(`Current speed: ${this.speedometer}`);
      return this;
    },
    enumerable: true,
    configurable: true
  },
  clearSpeed: {
    value: function () {
      this.speedometer = 0;
      console.log(`Speedometer cleared: ${this.speedometer}`);
      return this;
    },
    enumerable: true,
    configurable: true
  }
});

// Ланцюжковий виклик згідно з умовою ДЗ
car.setSpeed(200).setSpeed(300).getSpeed().clearSpeed();

// Перевірка методів *Speedometer / *Speedometr
car.setSpeedometer(120);
console.log("getSpeedometer():", car.getSpeedometer()); // 120
car.clearSpeedometr();
console.log("After clearSpeedometr():", car.getSpeedometer()); // 0