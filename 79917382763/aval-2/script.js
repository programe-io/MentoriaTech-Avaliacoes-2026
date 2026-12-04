
// FUNÇÃO PARA PUBLICAR
function publicar() {

    const input = document.getElementById("postInput");
    const texto = input.value.trim();

    if (texto === "") {
        alert("Digite alguma coisa antes de publicar!");
        return;
    }

    const feed = document.getElementById("feed");

    const novaPostagem = document.createElement("article");
    novaPostagem.className = "post";

    novaPostagem.innerHTML = `
        <div class="post-header">

            <div class="avatar">P</div>

            <div>
                <strong>Pedro</strong>
                <span>Agora mesmo</span>
            </div>

        </div>

        <div class="post-text"></div>

        <div class="post-actions">

            <button class="like-button" onclick="curtir(this)">
                Curtir ❤️
            </button>

            <button onclick="comentar(this)">
                Comentar 💬
            </button>

        </div>

        <div class="comments"></div>
    `;

    novaPostagem.querySelector(".post-text").textContent = texto;

    feed.prepend(novaPostagem);

    input.value = "";

    alert("Publicação realizada com sucesso!");
}


// FUNÇÃO PARA CURTIR
function curtir(botao) {

    botao.classList.toggle("liked");

    if (botao.classList.contains("liked")) {
        botao.textContent = "Curtido ❤️";
    } else {
        botao.textContent = "Curtir ❤️";
    }

}


// FUNÇÃO PARA COMENTAR
function comentar(botao) {

    const comentario = prompt("Digite seu comentário:");

    if (comentario === null || comentario.trim() === "") {
        return;
    }

    const postagem = botao.closest(".post");

    const areaComentarios = postagem.querySelector(".comments");

    const novoComentario = document.createElement("div");

    novoComentario.className = "comment";

    novoComentario.textContent = "Pedro: " + comentario;

    areaComentarios.appendChild(novoComentario);

}
