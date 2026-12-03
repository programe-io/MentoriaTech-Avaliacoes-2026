document.addEventListener("DOMContentLoaded", () => {

  const BACK_IMAGE = "https://i.postimg.cc/gkXVq31W/carta-fundo-original.png";

  const ALL_CARDS = [
    "https://i.postimg.cc/FRrbj8Xk/camera.png",
    "https://i.postimg.cc/j5x6zmY7/carta-com-coracao.png",
    "https://i.postimg.cc/63WVdgxZ/cerejas.png",
    "https://i.postimg.cc/bJy0QWfb/coelhinho.png",
    "https://i.postimg.cc/qRJc8SHy/coelho-dormindo.png",
    "https://i.postimg.cc/tTqdhwG3/coelho-na-xicara.png",
    "https://i.postimg.cc/MT60yNJy/coracao.png",
    "https://i.postimg.cc/4dfvzqRv/estrela.png",
    "https://i.postimg.cc/0QkGpF1d/flores-roxas.png",
    "https://i.postimg.cc/gJzyvQbK/hortensia-azul.png",
    "https://i.postimg.cc/W3NmMCcw/lavanda.png",
    "https://i.postimg.cc/d1sR8pcB/lirio-do-vale.png",
    "https://i.postimg.cc/25FFLmMW/lua.png",
    "https://i.postimg.cc/TPqq5GFg/margaridas.png",
    "https://i.postimg.cc/vmLLxMk5/morango.png",
    "https://i.postimg.cc/FKggkm8j/patinha.png",
    "https://i.postimg.cc/CKHHnYXG/rosa-na-redoma.png",
    "https://i.postimg.cc/G2LPkVn9/sinos-brancos.png",
    "https://i.postimg.cc/fLz7xpQJ/ursinho.png",
    "https://i.postimg.cc/76H1gdr5/xicara-de-cha.png",
    "https://i.postimg.cc/RV67Qwyj/buque-de-flores.png",
    "https://i.postimg.cc/jdwHQyBK/coelho-de-costas.png",
    "https://i.postimg.cc/hPzLbVNK/coelho-sentado.png",
    "https://i.postimg.cc/qMhsX2Wk/flor-de-cerejeira.png",
    "https://i.postimg.cc/dtb8WLcb/laco.png",
    "https://i.postimg.cc/X7Gfc9mm/medalha.png",
    "https://i.postimg.cc/rF01C53B/pocao.png",
    "https://i.postimg.cc/c4gRMf2P/tulipa-rosa.png"
  ];

  const TIME_BONUS = 4;

  let currentLevel = 1;
  let flippedCards = [];
  let matchedPairs = 0;
  let totalPairs = 0;
  let moves = 0;
  let lockBoard = false;
  let timeLeft = 0;
  let timerInterval = null;
  let timerStarted = false;
  let peekTimeout = null;

  function getLevelConfig(level) {

    const pairs = Math.min(
      2 + level * 2,
      ALL_CARDS.length
    );

    const time = Math.min(
      25 + (level - 1) * 4,
      73
    );

    const peekDuration = Math.min(
      1300 + pairs * 60,
      2800
    );

    const totalCards = pairs * 2;

    const isMobile = window.innerWidth <= 650;

    const gap = isMobile ? 8 : 12;

    const availableWidth = Math.max(
      150,
      Math.min(window.innerWidth - 32, 1100)
    );

    const header = document.querySelector(".game-header");
    const heading = document.querySelector(".board-heading");
    const footer = document.querySelector(".footer-note");

    const headerHeight = header.offsetHeight;
    const headingHeight = heading.offsetHeight;
    const footerHeight = footer.offsetHeight;

    const verticalPadding = isMobile ? 45 : 55;

    const availableHeight = Math.max(
      80,
      window.innerHeight -
      headerHeight -
      headingHeight -
      footerHeight -
      verticalPadding
    );

    let bestCols = 2;
    let bestCardWidth = 0;

    const maxCols = Math.min(
      totalCards,
      Math.max(2, Math.floor(availableWidth / 35))
    );

    for (let cols = 2; cols <= maxCols; cols++) {

      const rows = Math.ceil(totalCards / cols);

      const widthPerCard =
        (availableWidth - gap * (cols - 1)) / cols;

      const heightPerCard =
        (availableHeight - gap * (rows - 1)) / rows;

      const cardWidth = Math.min(
        widthPerCard,
        heightPerCard * 0.75
      );

      if (cardWidth > bestCardWidth) {
        bestCardWidth = cardWidth;
        bestCols = cols;
      }
    }

    const boardWidth =
      bestCols * bestCardWidth +
      gap * (bestCols - 1);

    return {
      level,
      pairs,
      time,
      peekDuration,
      cols: bestCols,
      boardWidth
    };
  }

  function disperseDeck(cards) {

    let deck = [...cards, ...cards];

    for (let pass = 0; pass < 6; pass++) {

      for (let i = deck.length - 1; i > 0; i--) {

        const j = Math.floor(Math.random() * (i + 1));

        [deck[i], deck[j]] = [deck[j], deck[i]];
      }
    }

    for (let i = 0; i < deck.length - 1; i++) {

      if (deck[i] === deck[i + 1]) {

        const swapWith =
          (i + Math.floor(deck.length / 2)) % deck.length;

        [deck[i + 1], deck[swapWith]] =
          [deck[swapWith], deck[i + 1]];
      }
    }

    return deck;
  }

  window.startLevel = function() {

    clearInterval(timerInterval);
    clearTimeout(peekTimeout);

    timerStarted = false;

    const config = getLevelConfig(currentLevel);

    const board = document.getElementById("board");
    const modal = document.getElementById("game-modal");
    const peekBanner = document.getElementById("peek-banner");

    modal.classList.remove("show");

    document.getElementById("timer-box")
      .classList.remove("low-time");

    totalPairs = config.pairs;
    timeLeft = config.time;

    matchedPairs = 0;
    moves = 0;
    flippedCards = [];
    lockBoard = true;

    document.getElementById("level").textContent =
      config.level;

    document.getElementById("timer").textContent =
      timeLeft;

    document.getElementById("moves").textContent =
      moves;

    board.style.gridTemplateColumns =
      `repeat(${config.cols}, minmax(0, 1fr))`;

    board.style.width =
      `${config.boardWidth}px`;

    board.style.maxWidth = "100%";

    const shuffledPool = [...ALL_CARDS]
      .sort(() => Math.random() - 0.5);

    const selectedCards =
      shuffledPool.slice(0, totalPairs);

    const deck = disperseDeck(selectedCards);

    board.innerHTML = "";

    const cardElements = [];

    deck.forEach((imgUrl) => {

      const card = document.createElement("div");

      card.classList.add("card");

      card.dataset.image = imgUrl;

      card.innerHTML = `
        <div class="card-face card-back">
          <img
            src="${BACK_IMAGE}"
            referrerpolicy="no-referrer"
            alt="Verso"
          >
        </div>

        <div class="card-face card-front">
          <img
            src="${imgUrl}"
            referrerpolicy="no-referrer"
            alt="Carta"
          >
        </div>
      `;

      card.addEventListener("click", () => {
        flipCard(card);
      });

      board.appendChild(card);

      cardElements.push(card);
    });

    peekBanner.classList.add("visible");

    setTimeout(() => {

      cardElements.forEach((card) => {
        card.classList.add("flipped");
      });

    }, 150);

    peekTimeout = setTimeout(() => {

      cardElements.forEach((card) => {
        card.classList.remove("flipped");
      });

      peekBanner.classList.remove("visible");

      lockBoard = false;

    }, config.peekDuration);

  };

  function startTimer() {

    if (timerStarted) return;

    timerStarted = true;

    timerInterval = setInterval(() => {

      timeLeft--;

      updateTimerDisplay();

      if (timeLeft <= 0) {

        clearInterval(timerInterval);

        handleGameOver();
      }

    }, 1000);

  }

  function updateTimerDisplay() {

    const timerEl = document.getElementById("timer");

    const timerBox = document.getElementById("timer-box");

    timerEl.textContent = timeLeft;

    if (timeLeft <= 7) {

      timerBox.classList.add("low-time");

    } else {

      timerBox.classList.remove("low-time");

    }

  }

  function addBonusTime() {

    timeLeft += TIME_BONUS;

    updateTimerDisplay();

    const bonusEl = document.getElementById("bonus-float");

    bonusEl.textContent = `+${TIME_BONUS}s!`;

    bonusEl.classList.add("show");

    setTimeout(() => {

      bonusEl.classList.remove("show");

    }, 700);

  }

  function flipCard(card) {

    if (
      lockBoard ||
      card.classList.contains("flipped") ||
      card.classList.contains("matched")
    ) {
      return;
    }

    startTimer();

    card.classList.add("flipped");

    flippedCards.push(card);

    if (flippedCards.length === 2) {

      moves++;

      document.getElementById("moves").textContent =
        moves;

      checkMatch();
    }

  }

  function checkMatch() {

    lockBoard = true;

    const [card1, card2] = flippedCards;

    const isMatch =
      card1.dataset.image === card2.dataset.image;

    if (isMatch) {

      card1.classList.add("matched");
      card2.classList.add("matched");

      matchedPairs++;

      addBonusTime();

      flippedCards = [];

      lockBoard = false;

      if (matchedPairs === totalPairs) {

        clearInterval(timerInterval);

        setTimeout(handleLevelComplete, 500);

      }

    } else {

      setTimeout(() => {

        card1.classList.remove("flipped");

        card2.classList.remove("flipped");

        flippedCards = [];

        lockBoard = false;

      }, 750);

    }

  }

  function handleLevelComplete() {

    const modal = document.getElementById("game-modal");

    const modalBox = document.getElementById("modal-box");

    const title = document.getElementById("modal-title");

    const message = document.getElementById("modal-message");

    const btn = document.getElementById("modal-btn");

    modalBox.classList.remove("gameover");

    title.textContent =
      `Nível ${currentLevel} Completo! (˶>ω<˶)`;

    message.textContent =
      "Você encontrou todos os pares! Pronto para o próximo desafio?";

    btn.textContent = "Próximo Nível ➔";

    btn.onclick = window.nextLevel;

    modal.classList.add("show");

  }

  function handleGameOver() {

    lockBoard = true;

    const modal = document.getElementById("game-modal");

    const modalBox = document.getElementById("modal-box");

    const title = document.getElementById("modal-title");

    const message = document.getElementById("modal-message");

    const btn = document.getElementById("modal-btn");

    modalBox.classList.add("gameover");

    title.textContent =
      "Tempo Esgotado! (｡•́︿•̀｡)";

    message.textContent =
      `Você chegou até o Nível ${currentLevel}. Tente novamente!`;

    btn.textContent = "Tentar Novamente";

    btn.onclick = window.resetToLevelOne;

    modal.classList.add("show");

  }

  window.nextLevel = function() {

    currentLevel++;

    window.startLevel();

  };

  window.resetToLevelOne = function() {

    currentLevel = 1;

    window.startLevel();

  };

  window.startLevel();

});
