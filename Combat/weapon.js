"use strict";

class Weapon {
  constructor(name, hitNumber, hitScale = 10) {
    this.name = name;
    this.hitNumber = hitNumber;
    this.hitScale = hitScale;
  }

  Hit() {
    const roll = Math.floor(Math.random() * this.hitScale) + 1;
    return roll <= this.hitNumber;
  }
}
