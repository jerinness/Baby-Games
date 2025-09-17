// Switch screens
function showGame(gameId) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(gameId).classList.add('active');
}

function backToMenu() {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById('menu').classList.add('active');
}

// -------------------- Memory Game --------------------
let memoryScore = 0;
let firstCard = null;
let secondCard = null;

function startMemoryGame() {
  memoryScore = 0;
  document.getElementById('memory-score').innerText = memoryScore;
  firstCard = null;
  secondCard = null;

  const emojis = ["🐶", "🐱", "🦄"];
  const cards = [...emojis, ...emojis]; // duplicate for pairs
  cards.sort(() => Math.random() - 0.5); // shuffle

  const grid = document.getElementById('memory-grid');
  grid.innerHTML = "";

  cards.forEach((emoji, index) => {
    const card = document.createElement('div');
    card.className = 'memory-card';
    card.dataset.emoji = emoji;
    card.textContent = "❓";
    card.addEventListener('click', () => flipCard(card));
    grid.appendChild(card);
  });
}

function flipCard(card) {
  if (card.textContent !== "❓" || secondCard) return;

  card.textContent = card.dataset.emoji;

  if (!firstCard) {
    firstCard = card;
  } else {
    secondCard = card;
    if (firstCard.dataset.emoji === secondCard.dataset.emoji) {
      memoryScore++;
      document.getElementById('memory-score').innerText = memoryScore;
      firstCard = null;
      secondCard = null;
    } else {
      setTimeout(() => {
        firstCard.textContent = "❓";
        secondCard.textContent = "❓";
        firstCard = null;
        secondCard = null;
      }, 800);
    }
  }
}

// -------------------- Balloon Pop --------------------
let balloonScore = 0;
function startBalloonGame() {
  const area = document.getElementById('balloon-area');
  area.innerHTML = "";
  balloonScore = 0;
  document.getElementById('balloon-score').innerText = balloonScore;

  for (let i = 0; i < 10; i++) {
    let balloon = document.createElement("div");
    balloon.className = "balloon";
    balloon.textContent = "🎈";
    balloon.style.left = Math.random() * 90 + "%";
    balloon.style.bottom = "-50px";
    balloon.onclick = () => {
      balloon.remove();
      balloonScore++;
      document.getElementById('balloon-score').innerText = balloonScore;
    };
    area.appendChild(balloon);
  }
}

// -------------------- Bubble Pop --------------------
let bubbleScore = 0;
function startBubbleGame() {
  const area = document.getElementById('bubble-area');
  area.innerHTML = "";
  bubbleScore = 0;
  document.getElementById('bubble-score').innerText = bubbleScore;

  for (let i = 0; i < 15; i++) {
    let bubble = document.createElement("div");
    bubble.className = "bubble";
    bubble.textContent = "🫧";
    bubble.style.left = Math.random() * 90 + "%";
    bubble.style.bottom = "-50px";
    bubble.onclick = () => {
      bubble.remove();
      bubbleScore++;
      document.getElementById('bubble-score').innerText = bubbleScore;
    };
    area.appendChild(bubble);
  }
}
