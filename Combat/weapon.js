"use strict";
// Create a Weapon class to create the player's weapon and its stats.
// Hit number determines the number of possible successful hits out of the hit scale. In this case, the sword has a 6/10 chance of hitting the goblin.
class Weapon {
  constructor(name, hitNumber, hitScale = 10) {
    this.name = name;
    this.hitNumber = hitNumber;
    this.hitScale = hitScale;
  }
  // if the random roll is less than or equal to the hit number, the attack hits. Otherwise, it misses.
  Hit() {
    const roll = Math.floor(Math.random() * this.hitScale) + 1;
    return roll <= this.hitNumber;
  }
}
