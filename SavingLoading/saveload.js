function saveGame(){

}
function loadGame(){
    
}

async function playerInfo() {
  const response = await fetch("/api/player_info");
  const data = await response.json();
  return data.current_room
}