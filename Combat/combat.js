"use strict";

// Create the player's weapon, player character, goblin and their stats.
const sword = new Weapon("Sword", 6);
const playerName = sessionStorage.getItem("playerName") || "Player";
const player = new Player(playerName, 100);
let goblin = new Monster("Hemogoblin", 30, 10);
const GGoblin = new Monster("Giant Goblin", 50, 15);
const MGoblin = new Monster("Goblin Master", 150, 30);

let combatEnd = false;
let current_room_number = 1;

function audio() {
  var audio = document.getElementById("audio");
  audio.play();
}

function nextRoom() {
  // Change HTML based on the player's progress.
  if (MGoblin.HP < 2) {
    window.location.href = "/Winner/winner.html";
  } else if (GGoblin.HP < 2) {
    window.location.href = "/Generator/generator.html";
  } else window.location.href = "/Navigation/navigation.html";
}

// Return to main menu after player dies.
function menu() {
  window.location.href = "/Menu/menu.html";
}

function retry() {
  window.location.reload();
}

function play() {
  document.getElementById("modal").classList.remove("show");
}

document.getElementById("playerHP").innerText =
  `${player.name} HP: ${player.HP}`;
document.getElementById("goblinHP").innerText = `Goblin HP: ${goblin.HP}`;

async function upgrade_player() {
  const response = await fetch("/api/upgrade", { method: "POST" });
  console.log("Player upgraded");

  // Update stats with the values saved in savegame.json.
  const stats = await response.json();
  player.HP = stats.player_hp;
  sword.damage = stats.weapon_damage;
  document.getElementById("playerHP").innerText =
    `${player.name} HP: ${player.HP}`;
  console.log(`Player HP upgraded to: ${player.HP}`);
  console.log(`Sword damage upgraded to: ${sword.damage}`);
}

async function changeGoblin() {
  // Load saved progress and update the player and goblin for the current room.
  const stats = await playerInfo();
  current_room_number = Number(stats.current_room);
  if (![1, 2, 3, 4, 5].includes(current_room_number)) {
    current_room_number = 1;
  }
  player.HP = Number(stats.player_hp ?? player.HP);
  sword.damage = Number(stats.weapon_damage ?? sword.damage);
  document.getElementById("playerHP").innerText =
    `${player.name} HP: ${player.HP}`;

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
    if (stats.gratos_joined === true) {
      MGoblin.HP -= 30;
      document.getElementById("status-text").innerText =
        "Gratos launched himself towards the Master Goblin and dealt 30 damage";
    }
    document.getElementById("goblinHP").innerText = `Goblin HP: ${MGoblin.HP}`;
    goblin = MGoblin;
  }
}

async function attack() {
  document.getElementById("status-text").innerText =
    "Attack by pressing the goblin!";

  if (sword.Hit()) {
    const isDefeated = goblin.takeDamage(sword.damage);
    document.getElementById("goblinHP").innerText = `Goblin HP: ${goblin.HP}`;

    if (isDefeated) {
      // Upgrades after winning battles and show the victory message. Except for the Master Goblin.
      if (current_room_number >= 2 && current_room_number <= 4) {
        try {
          await upgrade_player();
          document.getElementById("status-text").innerText =
            `The Goblin backed down and and dropped an upgrade material! 
            | Your HP: ${player.HP} | Sword damage: ${sword.damage} |`;
        } catch (error) {
          document.getElementById("status-text").innerText = error.message;
        }
      } else if (current_room_number === 5) {
        document.getElementById("status-text").innerText =
          "The Master Goblin has been defeated!";
      }

      // Stops attacks after the goblin is defeated.
      document.getElementById("goblinImage").style.pointerEvents = "none";
      document.getElementById("continue-btn").style.display = "";
      return;
    }
  } else {
    // if player misses the attack, the goblin attacks back.
    const PlayerDefeat = player.takeDamage(goblin.deals);
    document.getElementById("playerHP").innerText =
      `${player.name} HP: ${player.HP}`;

    if (PlayerDefeat) {
      document.getElementById("goblinImage").style.pointerEvents = "none";
      document.getElementById("death").hidden = false;
    }
  }
}
