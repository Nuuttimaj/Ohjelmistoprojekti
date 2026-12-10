//Kysytään pelaajan nimeä HTML-sivulla ja tallennetaan se muuttujaan player.name. Tämä nimi voidaan sitten käyttää pelin aikan.
let player = {
  name: "Player",
};

function nextRoom() {
  window.location.href = "/Combat/combat.html"; // Siirrytään Combat-sivulle
}

function play() {
  var audio = document.getElementById("audio");
  audio.play();
}

function savePlayerName() {
  const nameInput = document.getElementById("name-input");
  const name = nameInput.value.trim();

  if (!name) {
    nameInput.focus();
    return;
  }

  player.name = name;
  sessionStorage.setItem("playerName", player.name);
  document.getElementById("modal").hidden = true;
  change(6);
}

document.getElementById("conversation").style.display = "none";
// Funktio dialogin vaihtoon.

let x = 0;

function change(caseNumber) {
  document.getElementById("conversation").style.display = "";
  if (caseNumber !== undefined) {
    x = caseNumber;
  } else if (x === 3 || x === 4) {
    x = 5;
  } else {
    x++;
  }

  const news = document.getElementById("news")
  const conversation = document.getElementById("conversation");
  const gratos = document.getElementById("gratos")

  switch (x) {
    case 1:
      document.getElementById("prologue-text").hidden = true;
      conversation.innerText = `I was in my room playing videogames. I felt like something was wrong.
      Somebody called me, but I didn't recognize the voice... Who is in my home?
      Almost like the voice was in my head? ZAP* A lighting struck me and
      suddenly I was falling from the sky above the clouds.`;
      document.getElementById("next-btn1").style.display = "none";
      document.getElementById("next-btn").style.display = "";
      break;
    case 2:
      conversation.innerText =
        "???: Hey, you. You're finally awake! How are you feeling?";
        gratos.innerHTML = ` <img src="../Pictures/blackgratos.png" alt="gratos" class="gratos"> ` 
      document.getElementById("continue-btn").style.display = "none";
      document.getElementById("next-btn1").style.display = "none";
      document.getElementById("next-btn").style.display = "none";
      document.getElementById("good-btn").style.display = "";
      document.getElementById("bad-btn").style.display = "";
      break;
    // jos pelaaja valitsi "good" vaihtoehdon, niin näytetään seuraava teksti
    case 3:
      conversation.innerText =
        "???: I highly doubt that. It's like you fell from the heavens.";
      document.getElementById("good-btn").style.display = "none";
      document.getElementById("bad-btn").style.display = "none";
      document.getElementById("next-btn").style.display = "";

      break;
    // jos pelaaja valitsi "bad" vaihtoehdon, niin näytetään seuraava teksti
    case 4:
      conversation.innerText =
        "???: Well I'm not that surprised. You just fell from the heavens. You should be more careful.";
      document.getElementById("good-btn").style.display = "none";
      document.getElementById("bad-btn").style.display = "none";
      document.getElementById("next-btn").style.display = "";
      break;
    case 5:
      conversation.innerText = "???: Do you remember your name?";
      document.getElementById("gratos").style.display = "none";
      document.getElementById("next-btn").style.display = "none";
      // Lisätään model popup joka kysyy pelaajan nimen
      document.getElementById("modal").hidden = false;
      break;
    case 6:
      document.getElementById("gratos").style.display = "";
      conversation.innerText = `Player: Yes.. My name is ${player.name}.`;
      document.getElementById("next-btn").style.display = "";
      break;
    case 7:
      conversation.innerText = `???: Well, hello ${player.name}! Nice to meet you. My name is Gratos.`;
      break;
    case 8:
      gratos.innerHTML = ` <img src="../Pictures/gratos.png" alt="gratos" class="gratos"> `
      conversation.innerText = `Gratos: Here, take this sword. You will need it on your journey.`;
      break;
    case 9:
      conversation.innerText = `GRATOS: ${player.name.toUpperCase()} WATCH OUT A.......`;
      break;
    case 10:
      document.getElementById("gratos").style.display = "none";
      conversation.innerText = `${player.name}: ...`;
      break;
    case 11:
      conversation.innerText = `${player.name}: ...What? Where am I? What happened?`;
      break;
    case 12:
      conversation.innerText = `${player.name}: It seems like I was transported here. Somehow...`;
      break;
    case 13:
      conversation.innerText = `${player.name}: WAIT?? I AM IN A DUNGEON??`;
      break;
    case 14:
      conversation.innerText = `${player.name}: I need to find a way out. There is a poster on the stone wall.`;
      break;
    case 15:
      news.innerHTML = ` <img src="../Pictures/News.png" alt="news" class="news"> ` 
      conversation.innerHTML = ` ${player.name}: The Goblin master is running a generator in The Dungeon which pollutes the environment!`;
      break;
    case 16:
      conversation.innerText = `${player.name}: I have to find the goblin master and defeat him.`;
      document.getElementById("continue-btn").style.display = "";
      document.getElementById("next-btn").style.display = "none";
      break;
  }
}
