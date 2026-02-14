const music = document.getElementById("music");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const heartsContainer = document.getElementById("hearts-container");

let yesScale = 1;

function yesAnswer() {
  document.getElementById("response").innerHTML =
    "Yaaay 💕 Nardeen said YES 🥰";

  music.play();
  startHearts();
}

function moveNo() {
  // زر No يهرب
  const x = Math.random() * 200 - 100;
  const y = Math.random() * 100 - 50;
  noBtn.style.transform = `translate(${x}px, ${y}px)`;

  // زر Yes يكبر
  yesScale += 0.15;
  yesBtn.style.transform = `scale(${yesScale})`;
}

function startHearts() {
  for (let i = 0; i < 30; i++) {
    setTimeout(createHeart, i * 120);
  }
}

function createHeart() {
  const heart = document.createElement("div");
  heart.className = "heart";

  const hearts = ["❤️","💖","💕","💘"];
  heart.innerHTML = hearts[Math.floor(Math.random() * hearts.length)];

  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = Math.random() * 20 + 20 + "px";

  heartsContainer.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 4000);
}
