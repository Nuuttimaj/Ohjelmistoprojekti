"use strict";
// create a Player class to create the playername and HP.
class Player {
  constructor(name, HP) {
    this.name = name;
    this.HP = HP;
  }
  // Player takes damage based on the amount dealt with monster.
  takeDamage(amount) {
    this.HP = Math.max(0, this.HP - amount);
    return this.HP <= 0;
  }
}
