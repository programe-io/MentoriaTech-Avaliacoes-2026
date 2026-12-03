
// CURTIR PUBLICAÇÕES
document.addEventListener("click", function(event) {
    const botao = event.target.closest(".like-button");

    if (botao) {
        botao.classList.toggle("liked");

        if (botao.classList.contains("liked")) {
            botao.innerHTML = "♥";
        } else {
            botao.innerHTML = "♡";
        }
    }
});

// ABRIR E FECHAR MENU
const menuButton = document.querySelector(".menu-button");
const menuContent = document.querySelector(".menu-content");

if (menuButton && menuContent) {
    menuButton.addEventListener("click", function() {
        menuContent.classList.toggle("active");
    });
}

// INTERAÇÃO COM STORIES
document.querySelectorAll(".story").forEach(function(story) {
    story.addEventListener("click", function() {
        const nome = story.dataset.nome || "Usuário";
        alert("Você abriu o story de " + nome);
    });
});