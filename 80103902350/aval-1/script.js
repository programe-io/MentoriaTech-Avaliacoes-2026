
// Selecionando os elementos
const botaoPublicar = document.querySelector(".new-post button");
const campoTexto = document.querySelector("#postInput");
const main = document.querySelector("main");

// Função para publicar
botaoPublicar.addEventListener("click", function() {

    const texto = campoTexto.value.trim();

    if (texto === "") {
        alert("Digite uma publicação!");
        return;
    }

    // Criando uma nova postagem
    const postagem = document.createElement("article");
    postagem.classList.add("post");

    postagem.innerHTML = `
        <div class="post-header">
            <div class="user">
                <div class="avatar">W</div>

                <div>
                    <strong>Wallas</strong>
                    <span>Agora mesmo</span>
                </div>
            </div>
        </div>

        <div class="post-text">
            <p></p>
        </div>

        <div class="post-actions">
            <button class="likeButton" type="button">
                Curtir (0)
            </button>

            <button class="commentButton" type="button">
                Comentar
            </button>
        </div>

        <div class="comments"></div>
    `;

    postagem.querySelector(".post-text p").textContent = texto;

    // Adicionando ao feed
    main.insertBefore(postagem, main.children[1]);

    // Limpando o campo
    campoTexto.value = "";

});

// Função de curtir e comentar
document.addEventListener("click", function(event) {

    // Curtir publicação
    if (event.target.classList.contains("likeButton")) {

        let curtidas = Number(event.target.dataset.likes || 0);

        let curtiu = event.target.dataset.liked === "true";

        if (curtiu) {
            curtidas--;
            event.target.dataset.liked = "false";
        } else {
            curtidas++;
            event.target.dataset.liked = "true";
        }

        event.target.dataset.likes = curtidas;

        event.target.textContent =
            curtiu ? `Curtir (${curtidas})` :
            `Curtido (${curtidas})`;
    }

    // Comentar publicação
    if (event.target.classList.contains("commentButton")) {

        const postagem = event.target.closest(".post");

        const comentario = prompt("Digite seu comentário:");

        if (comentario === null || comentario.trim() === "") {
            return;
        }

        const areaComentarios = postagem.querySelector(".comments");

        const novoComentario = document.createElement("p");

        novoComentario.textContent = "Você: " + comentario;

        areaComentarios.appendChild(novoComentario);
    }

});

// Ativando os botões das postagens existentes
document.querySelectorAll(".post").forEach(function(postagem) {

    const botoes = postagem.querySelectorAll(".post-actions button");

    if (botoes.length >= 2) {

        botoes[0].classList.add("likeButton");
        botoes[1].classList.add("commentButton");

        botoes[0].dataset.likes = "0";
        botoes[0].dataset.liked = "false";

    }

});
