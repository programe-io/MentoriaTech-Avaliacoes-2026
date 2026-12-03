
// ELEMENTOS DA PUBLICAÇÃO
const campoTexto = document.getElementById("textoPost");
const botaoPublicar = document.getElementById("publicar");
const feed = document.getElementById("feed");

// PUBLICAR NOVA POSTAGEM
botaoPublicar.addEventListener("click", function() {

    const texto = campoTexto.value.trim();

    if (texto === "") {
        alert("Digite alguma coisa antes de publicar!");
        return;
    }

    const novaPostagem = document.createElement("article");

    novaPostagem.className = "post";

    novaPostagem.innerHTML = `
        <div class="post-header">
            <div class="user">
                <div class="avatar">M</div>

                <div class="user-info">
                    <strong>Miqueias</strong>
                    <span>Agora</span>
                </div>
            </div>
        </div>

        <div class="post-text"></div>

        <div class="post-actions">
            <button class="curtir">Curtir</button>
            <button class="comentar">Comentar</button>
        </div>

        <div class="comentarios"></div>
    `;

    novaPostagem.querySelector(".post-text").textContent = texto;

    feed.prepend(novaPostagem);

    campoTexto.value = "";

});

// INTERAÇÕES DO FEED
feed.addEventListener("click", function(event) {

    // BOTÃO CURTIR
    if (event.target.classList.contains("curtir")) {

        const botao = event.target;

        botao.classList.toggle("ativo");

        if (botao.classList.contains("ativo")) {
            botao.textContent = "Curtido";
        } else {
            botao.textContent = "Curtir";
        }

    }

    // BOTÃO COMENTAR
    if (event.target.classList.contains("comentar")) {

        const post = event.target.closest(".post");

        const comentarios = post.querySelector(".comentarios");

        const comentario = prompt("Digite seu comentário:");

        if (comentario && comentario.trim() !== "") {

            const novoComentario = document.createElement("div");

            novoComentario.className = "comentario-item";

            novoComentario.textContent = "Miqueias: " + comentario.trim();

            comentarios.appendChild(novoComentario);

        }

    }

});

console.log("Mini Feed iniciado com sucesso!");
