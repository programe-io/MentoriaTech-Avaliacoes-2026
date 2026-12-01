
document.addEventListener("DOMContentLoaded", function() {

  // Botões dos jogos
  const gameButtons = document.querySelectorAll(".play-button");

  gameButtons.forEach(function(button) {

    button.addEventListener("click", function() {

      const gameName = button.dataset.game;

      alert("Você selecionou: " + gameName + "! 🎮");

    });

  });

  // Botão surpresa
  const surpriseButton =
    document.getElementById("surpriseButton");

  const surpriseText =
    document.getElementById("surpriseText");

  const messages = [
    "🎮 Você nasceu para jogar!",
    "🚀 Uma nova aventura espera por você!",
    "🏆 Nunca desista dos seus desafios!",
    "🔥 O próximo nível está chegando!"
  ];

  surpriseButton.addEventListener("click", function() {

    const randomIndex =
      Math.floor(Math.random() * messages.length);

    surpriseText.textContent = messages[randomIndex];

  });

});
