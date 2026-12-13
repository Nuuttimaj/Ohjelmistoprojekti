function play() {
  var audio = document.getElementById("audio");
  audio.play();
}

// reset current room number to 1 and gratos to false
async function startGame() {
  await fetch("/api/reset", {
    method: "POST",
  });
  window.location.href = "../Prologue/prologue.html"; // change url to prologue
}

// Load saved game and redirect to the current html page based on the current room number
async function loadGame() {
  const saveData = await playerInfo();
  if (saveData.current_room == 1) {
    window.location.href = "../Prologue/prologue.html";
  } else if (saveData.current_room > 1) {
    window.location.href = "../Combat/combat.html";
  }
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
