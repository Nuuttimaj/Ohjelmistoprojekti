function resetGame() {
  window.location.href = "../Menu/menu.html"; // change url to main menu
}

// Pitää määrittää x-arvo x++ kun gratos löytyy aka huone 2 navigaatiossa
let x = 1;

async function printEnding() {
  let endingFile;

  switch (x) {
    case 1:
      endingFile = "/tekstitiedostot/ending_1.txt";
      break;
    case 2:
      endingFile = "/tekstitiedostot/ending_2.txt";
      break;
  }

  if (endingFile) {
    const response = await fetch(endingFile);
    document.getElementById("endingText").textContent = await response.text();
  }
}

printEnding();
