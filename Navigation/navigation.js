async function nextRooms(roomNumber){
    await fetch("/api/change_room", {
    method: "POST"
  });
    window.location.href = "/Combat/combat.html" // change url to combat
}