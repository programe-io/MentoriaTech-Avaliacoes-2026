
// Curtir publicação
function curtir(botao) {
    if (botao.innerHTML === "♡") {
        botao.innerHTML = "❤️";
        botao.style.color = "red";
    } else {
        botao.innerHTML = "♡";
        botao.style.color = "black";
    }
}

// Comentar publicação
function comentar() {
    let comentario = prompt("Digite seu comentário:");

    if (comentario !== null && comentario.trim() !== "") {
        alert("Comentário publicado: " + comentario);
    }
}

// Criar publicação
function publicar() {
    let imagem = document.getElementById("imagem").value;
    let legenda = document.getElementById("legenda").value;

    if (imagem.trim() === "") {
        alert("Digite o endereço de uma imagem!");
        return;
    }

    let feed = document.getElementById("feed");

    let novaPublicacao = document.createElement("div");
    novaPublicacao.className = "publicacao";

    novaPublicacao.innerHTML = `
        <div class="usuario">👤 Novo usuário</div>

        <img src="${imagem}" class="foto-post">

        <div class="acoes">
            <button onclick="curtir(this)">♡</button>
            <button onclick="comentar()">💬</button>
        </div>

        <div class="legenda">
            <p><strong>Novo usuário:</strong> ${legenda}</p>
        </div>

        <div class="acoes">
            <button onclick="excluir(this)">🗑️ Excluir</button>
        </div>
    `;

    feed.prepend(novaPublicacao);

    document.getElementById("imagem").value = "";
    document.getElementById("legenda").value = "";

    alert("Publicação criada com sucesso!");
}

// Excluir publicação
function excluir(botao) {
    let confirmar = confirm("Deseja excluir esta publicação?");

    if (confirmar) {
        botao.closest(".publicacao").remove();
    }
}
