//Kysytään pelaajan nimeä HTML-sivulla ja tallennetaan se muuttujaan player.name. Tämä nimi voidaan sitten käyttää pelin aikan.
let player = {
  name: "Player",
};
function nextRoom() {
  window.location.href = "/Combat/combat.html"; // change url to combat
}


function play() {
        var audio = document.getElementById("audio");
        audio.play();
      }

// Audio html tiedostoon
// onclick="play()"; this.onclick=null;

// Function to change the conversation.

let x = 0;

function change(caseNumber) {
  if (caseNumber !== undefined) {
    x = caseNumber;
  } else if (x === 2 || x === 3) {
    x = 4;
  } else {
    x++;
  }
  const conversation = document.getElementById("conversation");
  document.querySelectorAll(".prologue-text").forEach((paragraph) => {
    paragraph.hidden = true;
  });

  switch (x) {
    case 1:
      conversation.innerText =
        "Stranger: Hey, you. You're finally awake! How are you feeling?";
      document.getElementById("continue-btn").style.display = "none";
      document.getElementById("next-btn").style.display = "none";
      document.getElementById("good-btn").style.display = "";
      document.getElementById("bad-btn").style.display = "";

      break;
    // jos pelaaja valitsi "good" vaihtoehdon, niin näytetään seuraava teksti
    case 2:
      conversation.innerText =
        "Stranger: I highly doubt that. It's like you fell from the heavens.";
      document.getElementById("good-btn").style.display = "none";
      document.getElementById("bad-btn").style.display = "none";
      document.getElementById("next-btn").style.display = "";

      break;
    // jos pelaaja valitsi "bad" vaihtoehdon, niin näytetään seuraava teksti
    case 3:
      conversation.innerText =
        "Stranger: Well I'm not that surprised. You just fell from the heavens. You should be more careful.";
      document.getElementById("good-btn").style.display = "none";
      document.getElementById("bad-btn").style.display = "none";
      document.getElementById("next-btn").style.display = "";
      break;
    case 4:
      conversation.innerText = "Stranger: Do you remember your name?";
      // Lisätään model popup joka kysyy pelaajan nimen
      break;
    case 5:
      conversation.innerText = `Player: Yes.. My name is ${player.name}.`;
      break;
    case 6:
      conversation.innerText = `Gratos: hihihi söpöö, ${player.name}, Nice to meet you. My name is Gratos. Here, take this sword. You will need it on your journey.`;
      break;
    case 7:
      conversation.innerText = `Gratos: ${player.name} WATCH OUT A.......`;
      break;
    case 8:
      conversation.innerText = `${player.name}: ...What? Where am I? What happened?`;
      break;
    case 9:
      conversation.innerText = `${player.name}: There's something in my pocket.`;
      break;
    case 10:
      conversation.innerText = `Tähän kohtaan Millan tekemä sanomalehti?? tai jotain vastaavaa missä kerrotaan pelaajan motiivi`;
      break;
    case 11:
      conversation.innerText = `${player.name}: I have to find the goblin master and defeat him.`;
      break;
    case 12:
      conversation.innerText = "A goblin stands in your way.";
      document.getElementById("continue-btn").style.display = "";
      document.getElementById("next-btn").style.display = "none";
      break;
  }
}
