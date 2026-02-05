const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

const messages = [
  "T'es sûr(e) ?",
  "Vraiment ?",
  "Réfléchis 😭",
  "Allez stp…",
  "Non mais 😅",
  "Dernière chance 👀",
  "Ok stop là 😐"
];

let clicks = 0;
let yesScale = 1;

noBtn.addEventListener("click", () => {
  clicks++;

  // Change le texte du bouton Non
  noBtn.textContent = messages[Math.min(clicks - 1, messages.length - 1)];

  // Le bouton Oui grossit fort
  yesScale += 1;
  yesBtn.style.transform = `scale(${yesScale})`;

  // Le bouton Non rapetisse
  noBtn.style.transform = `scale(${Math.max(1 - clicks * 0.15, 0.4)})`;

  // Après 6 clics, Non disparaît
  if (clicks >= 6) {
    noBtn.classList.add("hidden");
  }
});

yesBtn.addEventListener("click", () => {
  window.location.href = "yes.html";
});
