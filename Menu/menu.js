function play() {
        var audio = document.getElementById("audio");
        audio.play();
      }

async function startGame(){
    await fetch("/api/reset", { // reset current room number to 1
    method: "POST"
  });// reset old save file if there is any
  // add onclick="startGame()" to start button in menu.html
  window.location.href = "../Prologue/prologue.html"; // change url to prologue
}

function loadGame(){
  // load old save file if there is any
  // add onclick="loadGame()" to load button in menu.html
  // change url to match data in old save file
}