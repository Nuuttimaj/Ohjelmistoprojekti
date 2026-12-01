function nextRoom() {
  // break generator
  // upgrade armor
  window.location.href = "/Combat/combat.html"; // change url to combat
}

function breakGenerator() {
  // break generator
  document.getElementById("generator").style.display = "none";
  document.getElementById("armor").style.display = "";
  document.getElementById("dialog").innerText =
    "You have broken and recycled the generator and upgraded your armor";
  document.querySelector(".button").style.display = "";
}
