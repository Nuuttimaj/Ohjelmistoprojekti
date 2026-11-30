function saveGame(){
  // poista tää jos ei käytetä myöhemmin
}
function loadGame(){
    // poista tää jos ei käytetä myöhemmin
}

async function playerInfo() {
  const response = await fetch("/api/player_info"); // fetch player data from server
  const data = await response.json();
  return data.current_room // return current room number
}