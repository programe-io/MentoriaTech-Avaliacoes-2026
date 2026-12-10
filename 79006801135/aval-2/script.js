
function curtir(botao) {
    const post = botao.parentElement;
    const quantidade = post.querySelector("span b");

    let curtidas = Number(quantidade.textContent);

    if (botao.classList.contains("curtido")) {
        curtidas--;
        botao.classList.remove("curtido");
        botao.textContent = "❤️ Curtir";
    } else {
        curtidas++;
        botao.classList.add("curtido");
        botao.textContent = "❤️ Curtido";
    }

    quantidade.textContent = curtidas;
}

function comentar(botao) {
    const post = botao.parentElement;
    const area = post.querySelector(".comentarios");

    const texto = prompt("Digite seu comentário:");

    if (texto && texto.trim() !== "") {
        const comentario = document.createElement("div");
        comentario.className = "comentario";
        comentario.textContent = "💬 Você: " + texto;

        area.appendChild(comentario);
    }
}

function novoPost() {
    const texto = prompt("O que você deseja publicar?");

    if (texto && texto.trim() !== "") {
        const feed = document.getElementById("feed");

        const post = document.createElement("div");
        post.className = "post";

        post.innerHTML = `
            <h3>🥋 Você</h3>
            <p class="descricao"></p>
            <div class="foto">🥋</div>
            <button onclick="curtir(this)">❤️ Curtir</button>
            <span><b>0</b> curtidas</span>
            <button onclick="comentar(this)">💬 Comentar</button>
            <div class="comentarios"></div>
        `;

        post.querySelector(".descricao").textContent = texto;

        feed.prepend(post);

        document.getElementById("total").textContent =
            feed.querySelectorAll(".post").length;
    }
}
