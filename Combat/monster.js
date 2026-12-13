"use strict";
// Create a Monster class to create the goblins and their stats.
class Monster {
  constructor(name, HP, deals) {
    this.name = name;
    this.HP = HP;
    this.deals = deals;
  }
  // Monster takes damage based on the amount dealt with weapon.
  takeDamage(amount) {
    this.HP = Math.max(0, this.HP - amount);
    return this.HP <= 0;
  }
  // Returns the amount of damage the monster deals to the player.
  dealDamage() {
    return this.deals;
  }
}
