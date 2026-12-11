

async function playerInfo() {
  const response = await fetch("/api/player_info"); // fetch player data from server
  const data = await response.json();
  return data // return savegame.json data
}