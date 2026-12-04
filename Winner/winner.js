function resetGame() {
  window.location.href = "../Menu/menu.html"; // change url to main menu
}


async function printEnding() {
  let endingFile;
  let x = (await playerInfo()).gratos_joined; // Hakee tiedon onko gratos mukana. Palauttaa true tai false.
  switch (x) {
    case false: // Jos gratos ei ole mukana
      endingFile = "/tekstitiedostot/ending_1.txt";
      break;
    case true: // Jos gratos on muakan
      endingFile = "/tekstitiedostot/ending_2.txt";
      break;
  }

  if (endingFile) {
    const response = await fetch(endingFile);
    document.getElementById("endingText").textContent = await response.text();
  }
}

printEnding();
