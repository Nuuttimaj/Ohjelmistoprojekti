async function nextRooms(roomNumber, bool = false) {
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
