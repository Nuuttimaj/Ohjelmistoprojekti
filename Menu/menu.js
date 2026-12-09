<<<<<<< HEAD
// function play() {
//         var audio = document.getElementById("audio");
//         audio.play();
//       }
=======
function play() {
  var audio = document.getElementById("audio");
  audio.play();
}
>>>>>>> origin/main

async function startGame() {
  await fetch("/api/reset", {
    // reset current room number to 1 and gratos to false
    method: "POST",
  }); // reset old save file if there is any
  // add onclick="startGame()" to start button in menu.html
  window.location.href = "../Prologue/prologue.html"; // change url to prologue
}

function loadGame() {
  // load old save file if there is any
  // add onclick="loadGame()" to load button in menu.html
  // change url to match data in old save file
}

// Variables
const modal = document.getElementById("modal");
const yes_button = document.getElementById("yes_button");
const no_button = document.getElementById("no_button");

// Modal displays on window load
window.onload = function () {
  openModal();
};

// Opens modal
function openModal() {
  modal.classList.add("show");
}

// Closes Modal
function closeModal() {
  modal.classList.remove("show");
}

// Button event listeners
yes_button.addEventListener("click", closeModal);
no_button.addEventListener("click", closeModal);

// Window closes if user presses no
function closeWindow() {
  window.close();
}
