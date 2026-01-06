const board = document.getElementById("game-board");

const emojis = ["🍎", "🍌", "🍇", "🍓", "🍎", "🍌", "🍇", "🍓"];
let shuffled = emojis.sort(() => 0.5 - Math.random());

let firstCard = null;
let secondCard = null;
let matchedPairs = 0;

function createCard(emoji) {
  const card = document.createElement("div");
  card.classList.add("card");
  card.dataset.emoji = emoji;
  card.textContent = "";

  card.addEventListener("click", () => {
    if (card.classList.contains("flipped") || secondCard) return;

    card.textContent = emoji;
    card.classList.add("flipped");

    if (!firstCard) {
      firstCard = card;
    } else {
      secondCard = card;

      if (firstCard.dataset.emoji === secondCard.dataset.emoji) {
        matchedPairs++;
        firstCard = null;
        secondCard = null;

        if (matchedPairs === emojis.length / 2) {
          setTimeout(() => {
            window.location.href = "congrats.html";
          }, 1000);
        }
      } else {
        setTimeout(() => {
          firstCard.textContent = "";
          secondCard.textContent = "";
          firstCard.classList.remove("flipped");
          secondCard.classList.remove("flipped");
          firstCard = null;
          secondCard = null;
        }, 800);
      }
    }
  });

  return card;
}

shuffled.forEach(emoji => {
  board.appendChild(createCard(emoji));
});
const board = document.getElementById("game-board");

const emojis = ["🍎", "🍌", "🍇", "🍓", "🍎", "🍌", "🍇", "🍓"];
let shuffled = emojis.sort(() => 0.5 - Math.random());

let firstCard = null;
let secondCard = null;
let matchedPairs = 0;

function createCard(emoji) {
  const card = document.createElement("div");
  card.classList.add("card");
  card.dataset.emoji = emoji;
  card.textContent = "";

  card.addEventListener("click", () => {
    if (card.classList.contains("flipped") || secondCard) return;

    card.textContent = emoji;
    card.classList.add("flipped");

    if (!firstCard) {
      firstCard = card;
    } else {
      secondCard = card;

      if (firstCard.dataset.emoji === secondCard.dataset.emoji) {
        matchedPairs++;
        firstCard = null;
        secondCard = null;

        if (matchedPairs === emojis.length / 2) {
          setTimeout(() => {
            window.location.href = "congrats.html";
          }, 1000);
        }
      } else {
        setTimeout(() => {
          firstCard.textContent = "";
          secondCard.textContent = "";
          firstCard.classList.remove("flipped");
          secondCard.classList.remove("flipped");
          firstCard = null;
          secondCard = null;
        }, 800);
      }
    }
  });

  return card;
}

shuffled.forEach(emoji => {
  board.appendChild(createCard(emoji));
});
