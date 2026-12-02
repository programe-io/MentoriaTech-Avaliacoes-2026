
// SELECIONAR ELEMENTOS
const formulario = document.getElementById("post-form");
const campoTexto = document.getElementById("post-input");
const feed = document.querySelector(".feed");

// CRIAR NOVA PUBLICAÇÃO
formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const texto = campoTexto.value.trim();

    if (texto === "") {
        alert("Digite alguma coisa antes de publicar!");
        return;
    }

    // Criar postagem
    const postagem = document.createElement("article");
    postagem.classList.add("post");

    postagem.innerHTML = `
        <div class="post-header">

            <div class="avatar">I</div>

            <div>
                <strong>Isa</strong>
                <span>Agora mesmo</span>
            </div>

        </div>

        <p class="post-text"></p>

        <div class="post-actions">

            <button class="like-btn">
                Curtir <span>0</span>
            </button>

            <button class="comment-btn">
                Comentar
            </button>

        </div>

        <div class="comments"></div>
    `;

    // Inserir texto de forma segura
    postagem.querySelector(".post-text").textContent = texto;

    // Adicionar no início do feed
    feed.insertBefore(postagem, feed.children[1]);

    // Limpar campo
    campoTexto.value = "";

});

// CURTIR PUBLICAÇÕES
document.addEventListener("click", function(event) {

    if (event.target.closest(".like-btn")) {

        const botao = event.target.closest(".like-btn");
        const contador = botao.querySelector("span");

        let curtidas = Number(contador.textContent);

        curtidas++;

        contador.textContent = curtidas;

        botao.style.backgroundColor = "#e84393";
    }

});

// ADICIONAR COMENTÁRIOS
document.addEventListener("click", function(event) {

    if (event.target.closest(".comment-btn")) {

        const postagem = event.target.closest(".post");

        const comentario = prompt("Digite seu comentário:");

        if (comentario && comentario.trim() !== "") {

            const areaComentarios =
                postagem.querySelector(".comments");

            const novoComentario =
                document.createElement("div");

            novoComentario.classList.add("comment");

            novoComentario.textContent = comentario.trim();

            areaComentarios.appendChild(novoComentario);

        }

    }

});
