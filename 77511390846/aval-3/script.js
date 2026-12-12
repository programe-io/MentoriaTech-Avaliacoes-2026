
// Ativar os ícones
lucide.createIcons();

// Sistema de curtidas
const botoesCurtir = document.querySelectorAll(".like-btn");

botoesCurtir.forEach(function(botao) {
    botao.addEventListener("click", function() {
        botao.classList.toggle("liked");

        const postagem = botao.closest(".post");
        const contador = postagem.querySelector(".likes-count");

        let curtidas = Number(
            contador.textContent.split(" ")[0].replace(".", "")
        );

        if (botao.classList.contains("liked")) {
            curtidas++;
        } else {
            curtidas--;
        }

        contador.textContent =
            curtidas.toLocaleString("pt-BR") + " curtidas";
    });
});

// Sistema de salvar postagem
const botoesSalvar = document.querySelectorAll(".save-btn");

botoesSalvar.forEach(function(botao) {
    botao.addEventListener("click", function() {
        botao.classList.toggle("saved");

        if (botao.classList.contains("saved")) {
            botao.innerHTML = '<i data-lucide="bookmark-check"></i>';
        } else {
            botao.innerHTML = '<i data-lucide="bookmark"></i>';
        }

        lucide.createIcons();
    });
});

// Sistema de seguir usuários
const botoesSeguir = document.querySelectorAll(".follow-btn");

botoesSeguir.forEach(function(botao) {
    botao.addEventListener("click", function() {
        if (botao.textContent === "Seguir") {
            botao.textContent = "Seguindo";
            botao.style.color = "#8e8e8e";
        } else {
            botao.textContent = "Seguir";
            botao.style.color = "#0095f6";
        }
    });
});

// Sistema de comentários
const camposComentario = document.querySelectorAll(
    ".post-description input"
);

camposComentario.forEach(function(campo) {
    campo.addEventListener("keydown", function(evento) {
        if (evento.key === "Enter" && campo.value.trim() !== "") {
            const postagem = campo.closest(".post");
            const comentarios = postagem.querySelector(".comments");

            const novoComentario = document.createElement("p");
            novoComentario.innerHTML =
                "<strong>meu_perfil</strong> " +
                campo.value.replace(/</g, "&lt;").replace(/>/g, "&gt;");

            postagem.querySelector(".post-description").insertBefore(
                novoComentario,
                campo
            );

            comentarios.textContent = "Comentários atualizados";
            campo.value = "";
        }
    });
});

// Mensagem ao clicar em adicionar story
const adicionarStory = document.querySelector(".add-story");

adicionarStory.addEventListener("click", function() {
    alert("Área de adicionar story!");
});

// Mensagem ao clicar nos stories
const stories = document.querySelectorAll(".story-ring:not(.small)");

stories.forEach(function(story) {
    story.addEventListener("click", function() {
        const nome = story.parentElement.querySelector("p").textContent;
        alert("Você abriu o story de " + nome);
    });
});
