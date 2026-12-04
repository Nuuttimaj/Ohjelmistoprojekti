"use strict";

const sword = new Weapon("Sword", 6, 4);
const playerName = sessionStorage.getItem("playerName") || "Player";
const player = new Player(playerName, 100);
let goblin = new Monster("Hemogoblin", 20, 10);
const GGoblin = new Monster("Giant Goblin", 50, 20);
const MGoblin = new Monster("Goblin Master", 100, 30);

let combatEnd = false;

function nextRoom() {
  if (MGoblin.HP < 2) {
    window.location.href = "/Winner/winner.html";
  } else if (GGoblin.HP < 2) {
    window.location.href = "/Generator/generator.html";
  } else window.location.href = "/Navigation/navigation.html";
}

// Tämä jos pelaaja kuolee
function menu() {
  window.location.href = "/Menu/menu.html";
}

document.getElementById("playerHP").innerText =
  `${player.name} HP: ${player.HP}`;
document.getElementById("goblinHP").innerText = `Goblin HP: ${goblin.HP}`;

async function changeGoblin() {
  // change goblin picture, goblin hp and goblin damage
  const current_room_number = (await playerInfo()).current_room;
  if (current_room_number == 1) {
    document.getElementById("goblinImage").src = "/Pictures/goblin.png";
    document.getElementById("goblinHP").innerText = `Goblin HP: ${goblin.HP}`;
  } else if (current_room_number == 2) {
    document.getElementById("goblinImage").src = "/Pictures/goblin2.png";
    document.getElementById("goblinHP").innerText = `Goblin HP: ${GGoblin.HP}`;
    goblin = GGoblin;
  } else if (current_room_number == 3) {
    document.getElementById("goblinImage").src = "/Pictures/goblin3.png";
    document.getElementById("goblinHP").innerText = `Goblin HP: ${GGoblin.HP}`;
    goblin = GGoblin;
  } else if (current_room_number == 4) {
    document.getElementById("goblinImage").src = "/Pictures/goblin4.png";
    document.getElementById("goblinHP").innerText = `Goblin HP: ${GGoblin.HP}`;
    goblin = GGoblin;
  } else if (current_room_number == 5) {
    document.getElementById("goblinImage").src = "/Pictures/goblinboss.png";
    document.getElementById("goblinHP").innerText = `Goblin HP: ${MGoblin.HP}`;
    goblin = MGoblin;
  }
}

function attack() {
  if (sword.Hit()) {
    const isDefeated = goblin.takeDamage(sword.damage);
    document.getElementById("goblinHP").innerText = `Goblin HP: ${goblin.HP}`;
    console.log(`${goblin.name} took damage, Goblin HP is now: ${goblin.HP}`); // Vain konsoliin tulostuvaa

    if (isDefeated) {
      console.log("Äijä delas");
      document.getElementById("goblinImage").style.pointerEvents = "none"; // estää goblinin kuvan klikkauksen
      document.getElementById("continue-btn").style.display = "";
      return;
    }
  } else {
    const PlayerDefeat = player.takeDamage(goblin.deals);
    document.getElementById("playerHP").innerText =
      `${player.name} HP: ${player.HP}`;
    console.log(`You swing your sword but missed! Player HP: ${player.HP}`); // Vain konsoliin tulostuvaa

    if (PlayerDefeat) {
      console.log("Ai mun olkapää! Kuolit");
      document.getElementById("goblinImage").style.pointerEvents = "none";
      document.getElementById("death").hidden = false;
    }
  }
}
