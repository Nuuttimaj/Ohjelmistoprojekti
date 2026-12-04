
  // break generator
  // upgrade armor
async function nextRoom(roomNumber, bool=false){ // change current room to roomNumber parameter
    await fetch("/api/change_room", {
    method: "POST",
    headers: {
    "Content-Type": "application/json"
    },
    body: JSON.stringify({ room: roomNumber, gratos: bool}) // Sends room number to save file
    });
    window.location.href = "/Combat/combat.html" // change url to combat
}

function breakGenerator() {
  // break generator
  document.getElementById("generator").style.display = "none";
  document.getElementById("armor").style.display = "";
  document.getElementById("dialog").innerText =
    "You have broken and recycled the generator and upgraded your armor";
  document.querySelector(".button").style.display = "";
}
