function resetGame() {
  window.location.href = "../Menu/menu.html"; // change url to main menu
}

async function printEnding() {
  const endingText = document.getElementById("endingText");
  try {
    const playerData = await playerInfo();
    const gratosJoined = playerData.gratos_joined === true; // || playerData.gratos_joined === "true";
    const endingFile = gratosJoined
      ? "/tekstitiedostot/ending_2.txt"
      : "/tekstitiedostot/ending_1.txt";
    const response = await fetch(endingFile);
    document.getElementById("endingText").textContent = await response.text();
  } catch (error) {
    endingText.textContent = "Error loading ending text: " + error.message;
  }
}

printEnding();
