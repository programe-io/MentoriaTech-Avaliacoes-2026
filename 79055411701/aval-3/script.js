
function curtir(botao) {
    let post = botao.closest(".post");
    let curtidas = post.querySelector(".likes");

    let quantidade = Number(curtidas.innerText);

    if (botao.innerText === "🤍") {
        botao.innerText = "❤️";
        curtidas.innerText = quantidade + 1;
    } else {
        botao.innerText = "🤍";
        curtidas.innerText = quantidade - 1;
    }
}

function comentar(botao) {
    let comentario = prompt("Digite seu comentário:");

    if (comentario) {
        let post = botao.closest(".post");
        let area = post.querySelector(".comments");

        let novoComentario = document.createElement("p");
        novoComentario.innerText = "💬 " + comentario;

        area.appendChild(novoComentario);
    }
}

function criarPost() {
    let usuario = document.getElementById("usuario").value;
    let imagem = document.getElementById("imagem").value;
    let legenda = document.getElementById("legenda").value;

    if (usuario === "" || imagem === "" || legenda === "") {
        alert("Preencha todos os campos!");
        return;
    }

    let feed = document.querySelector(".feed");

    let post = document.createElement("div");
    post.className = "post";

    post.innerHTML = `
        <div class="user">
            <img src="https://i.pravatar.cc/70?img=5">
            <strong>${usuario.replace(/[&<>"']/g, "")}</strong>
        </div>

        <img class="post-image" src="${imagem.replace(/"/g, "&quot;")}">

        <div class="actions">
            <button onclick="curtir(this)">🤍</button>
            <button onclick="comentar(this)">💬</button>
            <button>📤</button>
        </div>

        <p><strong class="likes">0</strong> curtidas</p>
        <p><strong>${usuario.replace(/[&<>"']/g, "")}</strong> ${legenda.replace(/[&<>"']/g, "")}</p>
        <div class="comments"></div>
    `;

    feed.prepend(post);

    document.getElementById("usuario").value = "";
    document.getElementById("imagem").value = "";
    document.getElementById("legenda").value = "";

    alert("Publicação criada com sucesso!");
}
