function resetGame() {
  window.location.href = "../Menu/menu.html"; // change url to main menu
}

function play() {
  var audio = document.getElementById("audio");
  audio.play();
}

// print ending text based if Gratos has joined or not
async function printEnding() {
  const endingText = document.getElementById("endingText");
  try {
    const playerData = await playerInfo();
    const gratosJoined = playerData.gratos_joined === true;
    const endingFile = gratosJoined
      ? "/tekstitiedostot/ending_2.txt"
      : "/tekstitiedostot/ending_1.txt";
    const response = await fetch(endingFile);
    document.getElementById("endingText").textContent = await response.text();
  } catch (error) {
    endingText.textContent = "Error loading ending text: " + error.message;
  }
}

// Function for changing the conversation.

let x = 0;

function change(caseNumber) {
  if (caseNumber !== undefined) {
    x = caseNumber;
  } else {
    x++;
  }

  const conversation = document.getElementById("conversation");
  const name = sessionStorage.getItem("playerName") || "Player";

  switch (x) {
    case 1:
      conversation.innerText = `${name}: I have defeated the Goblin Master and saved the village!`;
      break;
    case 2:
      conversation.innerText = `${name}: You have done a lot of bad for the village, but I will forgive you, if you change your ways!`;
      break;
    case 3:
      conversation.innerText =
        "Goblin Master: Thank kind sir you is! I done many bad things.";
      break;
    case 4:
      conversation.innerText = `${name}: You don't have to run the generator and pollute the environment.`;
      break;
    case 5:
      conversation.innerText = "Goblin Master: What mean?";
      break;
    case 6:
      conversation.innerText = `${name}: With the help of the villagers, we can find a better way to power the dungeon without harming the environment.`;
      break;
    case 7:
      conversation.innerText =
        "Goblin Master: I... I not know. Thank you for show me better way.";
      break;
    case 8:
      document.getElementById("conversation").style.display = "none";
      document.getElementById("hemogoblin").style.display = "none";
      document.getElementById("ending-title").style.display = "";
      document.getElementById("endingText").style.display = "";
      printEnding();
      document.getElementById("next-btn").style.display = "none";
      document.getElementById("menu-btn").style.display = "";
      break;
    default:
      return;
  }
}

change();
