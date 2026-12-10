function play() {
  var audio = document.getElementById("audio");
  audio.play();
}

// break generator
// upgrade armor
async function nextRoom(roomNumber, bool = false) {
  // change current room to roomNumber parameter
  await fetch("/api/change_room", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ room: roomNumber, gratos: bool }), // Sends room number to save file
  });
  window.location.href = "/Combat/combat.html"; // change url to combat
}

let x = 0;

function change(caseNumber) {
  if (caseNumber !== undefined) {
    x = caseNumber;
  } else {
    x++;
  }

  const dialog = document.getElementById("dialog");
  const name = sessionStorage.getItem("playerName") || "Player";

  switch (x) {
    case 1:
      dialog.innerText = `Gratos: Woah!... Chillax ${name}. It's me Gratos. You are swinging that sword like a madman, you nearly hit me!`;
      break;
    case 2:
      dialog.innerText = `${name}: Oh, it's just you. Gratos, we don't have time. We have to defeat the Goblin Master!`;
      break;
    case 3:
      dialog.innerText = `Gratos: Man, I am glad I found you, I saw the news, I am with you!`;
      break;
    case 4:
      dialog.innerText = `Gratos: Break the generator and I will upgrade your armor and sword. You will need it to defeat the Goblin Master!`;
      break;
    case 5:
      document.getElementById("gratos").style.display = "none";
      document.getElementById("dialog-next").style.display = "none";
      document.getElementById("generator").style.display = "";
      break;
  }
}

async function startGratosDialogue() {
  const stats = await playerInfo();

  if (stats.gratos_joined) {
    document.getElementById("gratos").style.display = "";
    document.getElementById("dialog-next").style.display = "";
    change(1);
  } else {
    document.getElementById("dialog").innerText =
      "Break the generator to upgrade your armor and sword. You will need them to defeat the Goblin Master!";
    document.getElementById("generator").style.display = "";
  }
}

startGratosDialogue();

async function breakGenerator() {
  try {
    const response = await fetch("/api/upgrade", { method: "POST" });
    const stats = await response.json();
    document.getElementById("generator").style.display = "none";
    document.getElementById("armor").style.display = "";
    document.getElementById("dialog").innerText =
      `You recycled the generator. Your HP is now: ${stats.player_hp}; and weapon deals: ${stats.weapon_damage}.`;
    document.getElementById("next-room").style.display = "";
  } catch (error) {
    document.getElementById("dialog").innerText = error.message;
  }
}
