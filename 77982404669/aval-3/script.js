
function curtir(botao) {
    const post = botao.closest(".post");
    const likes = post.querySelector(".likes");

    let quantidade = Number(
        likes.innerText.replace(/\D/g, "")
    );

    if (botao.innerText === "♡") {
        botao.innerText = "❤️";
        quantidade++;
    } else {
        botao.innerText = "♡";
        quantidade--;
    }

    likes.innerText =
        "❤️ " + quantidade.toLocaleString("pt-BR") + " curtidas";
}

function comentar(botao) {
    const post = botao.closest(".post");
    const input = post.querySelector(".comentar input");
    const comentarios = post.querySelector(".comentarios");

    if (input.value.trim() === "") {
        alert("Digite um comentário!");
        return;
    }

    const novo = document.createElement("p");
    const usuario = document.createElement("b");

    usuario.textContent = "Você: ";
    novo.appendChild(usuario);
    novo.appendChild(document.createTextNode(input.value));

    comentarios.appendChild(novo);
    input.value = "";
}

function focarComentario(botao) {
    const post = botao.closest(".post");
    post.querySelector(".comentar input").focus();
}

function compartilhar() {
    if (navigator.share) {
        navigator.share({
            title: "VascoGram",
            text: "Confira essa publicação vascaína!"
        });
    } else {
        alert("Compartilhamento não disponível.");
    }
}

function criarPost() {
    const imagem = document.getElementById("imagem").value.trim();
    const legenda = document.getElementById("legenda").value.trim();

    if (!imagem || !legenda) {
        alert("Preencha a imagem e a legenda!");
        return;
    }

    const post = document.createElement("article");
    post.className = "post";

    const topo = document.createElement("div");
    topo.className = "post-topo";

    const logo = document.createElement("div");
    logo.className = "logo";
    logo.textContent = "CRVG";

    const usuario = document.createElement("div");
    usuario.innerHTML = "<h3>vascaíno</h3><small>Agora mesmo</small>";

    topo.append(logo, usuario);

    const foto = document.createElement("img");
    foto.src = imagem;
    foto.alt = "Publicação vascaína";

    const info = document.createElement("div");
    info.className = "post-info";

    info.innerHTML = `
        <div class="acoes">
            <button onclick="curtir(this)">♡</button>
            <button onclick="focarComentario(this)">💬</button>
            <button onclick="compartilhar()">↗</button>
        </div>
        <p class="likes">❤️ 0 curtidas</p>
        <p class="legenda"></p>
        <div class="comentarios"></div>
        <div class="comentar">
            <input type="text" placeholder="Adicione um comentário...">
            <button onclick="comentar(this)">Enviar</button>
        </div>
    `;

    info.querySelector(".legenda").textContent = legenda;

    post.append(topo, foto, info);

    document.getElementById("feed").prepend(post);

    document.getElementById("imagem").value = "";
    document.getElementById("legenda").value = "";
}
