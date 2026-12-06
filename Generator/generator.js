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

async function breakGenerator() {
  try {
    const response = await fetch("/api/upgrade", { method: "POST" });
    const stats = await response.json();
    document.getElementById("generator").style.display = "none";
    document.getElementById("armor").style.display = "";
    document.getElementById("dialog").innerText =
      `You recycled the generator. Your HP is now: ${stats.player_hp}; and weapon deals: ${stats.weapon_damage}.`;
    document.querySelector(".button").style.display = "";
  } catch (error) {
    document.getElementById("dialog").innerText = error.message;
  }
}
