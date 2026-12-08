
function curtir(botao) {
    if (botao.classList.contains("curtido")) {
        botao.classList.remove("curtido");
        botao.innerHTML = "♡ Curtir";
        botao.style.background = "#ff1493";
    } else {
        botao.classList.add("curtido");
        botao.innerHTML = "💗 Curtido";
        botao.style.background = "#c21870";
    }
}

function comentar() {
    let comentario = prompt("Digite seu comentário 💗");

    if (comentario && comentario.trim() !== "") {
        alert("Seu comentário foi adicionado: " + comentario);
    }
}

function publicarPost() {
    const texto = document.getElementById("textoPost");
    const feed = document.getElementById("feed");

    if (texto.value.trim() === "") {
        alert("Escreva alguma coisa antes de publicar! 🎀");
        return;
    }

    const postagem = document.createElement("article");
    postagem.className = "post";

    postagem.innerHTML = `
        <div class="post-header">
            <div class="avatar">N</div>
            <div>
                <strong>Nina Sophia</strong>
                <span>Agora mesmo</span>
            </div>
        </div>

        <p class="post-text">${texto.value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")}</p>

        <div class="post-actions">
            <button onclick="curtir(this)">♡ Curtir</button>
            <button onclick="comentar()">💬 Comentar</button>
        </div>
    `;

    feed.prepend(postagem);
    texto.value = "";

    alert("Publicação realizada com sucesso! 💗");
}
