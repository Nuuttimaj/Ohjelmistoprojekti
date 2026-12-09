"use strict";

class Weapon {
  constructor(name, hitNumber, hitScale = 6) {
    this.name = name;
    this.hitNumber = hitNumber;
    this.hitScale = hitScale;
  }

  Hit() {
    const roll = Math.floor(Math.random() * this.hitScale) + 1;
    return roll <= this.hitNumber;
  }
}
