
// FUNÇÃO PARA PUBLICAR
function publicar() {

    const campo = document.getElementById("postText");
    const texto = campo.value.trim();

    if (texto === "") {
        alert("Digite alguma coisa antes de publicar!");
        return;
    }

    const feed = document.getElementById("feed");

    const postagem = document.createElement("article");
    postagem.className = "post";

    postagem.innerHTML = `
        <div class="post-header">
            <div class="avatar">P</div>
            <div>
                <strong>Pedro</strong>
                <span>Agora mesmo</span>
            </div>
        </div>

        <div class="post-text"></div>

        <div class="post-actions">
            <button onclick="curtir(this)">♡ Curtir</button>
            <button onclick="comentar(this)">💬 Comentar</button>
        </div>

        <div class="comentarios"></div>
    `;

    // Insere o texto com segurança
    postagem.querySelector(".post-text").textContent = texto;

    // Adiciona no início do feed
    feed.prepend(postagem);

    campo.value = "";

}

// FUNÇÃO CURTIR
function curtir(botao) {

    if (botao.classList.contains("curtido")) {

        botao.classList.remove("curtido");
        botao.textContent = "♡ Curtir";
        botao.style.background = "#1877f2";

    } else {

        botao.classList.add("curtido");
        botao.textContent = "♥ Curtido";
        botao.style.background = "#e0245e";

    }

}

// FUNÇÃO COMENTAR
function comentar(botao) {

    const post = botao.closest(".post");
    const comentarios = post.querySelector(".comentarios");

    const texto = prompt("Digite seu comentário:");

    if (texto && texto.trim() !== "") {

        const comentario = document.createElement("p");

        comentario.textContent = "Você: " + texto.trim();

        comentarios.appendChild(comentario);

    }

}
