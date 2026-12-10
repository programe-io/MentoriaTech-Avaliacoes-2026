
function curtir(botao) {
    const post = botao.closest(".post");
    const contador = post.querySelector(".curtidas");

    let quantidade = Number(
        post.dataset.curtidas || 0
    );

    if (botao.dataset.curtido === "sim") {
        quantidade--;
        botao.dataset.curtido = "nao";
        botao.textContent = "❤️ Curtir";
    } else {
        quantidade++;
        botao.dataset.curtido = "sim";
        botao.textContent = "💖 Curtido";
    }

    post.dataset.curtidas = quantidade;
    contador.textContent = quantidade + " curtidas";
}

function comentar(botao) {
    const texto = prompt("Digite seu comentário:");

    if (texto && texto.trim() !== "") {
        const post = botao.closest(".post");
        const comentarios = post.querySelector(".comentarios");

        const novoComentario = document.createElement("p");
        novoComentario.textContent = "💬 " + texto.trim();

        comentarios.appendChild(novoComentario);
    }
}

function criarPost() {
    const nome = document.getElementById("nome").value.trim();
    const imagem = document.getElementById("imagem").value.trim();
    const legenda = document.getElementById("legenda").value.trim();

    if (!nome || !imagem || !legenda) {
        alert("Preencha todos os campos!");
        return;
    }

    try {
        const url = new URL(imagem);

        if (!["https:", "http:"].includes(url.protocol)) {
            alert("Digite uma URL de imagem válida!");
            return;
        }

        const post = document.createElement("article");
        post.className = "post";

        const titulo = document.createElement("h3");
        titulo.textContent = "👤 " + nome;

        const foto = document.createElement("img");
        foto.src = url.href;
        foto.alt = "Imagem publicada";
        foto.onerror = function() {
            alert("Não foi possível carregar essa imagem.");
            post.remove();
        };

        const acoes = document.createElement("div");
        acoes.className = "acoes";

        const curtirBtn = document.createElement("button");
        curtirBtn.textContent = "❤️ Curtir";
        curtirBtn.onclick = function() {
            curtir(this);
        };

        const comentarBtn = document.createElement("button");
        comentarBtn.textContent = "💬 Comentar";
        comentarBtn.onclick = function() {
            comentar(this);
        };

        acoes.append(curtirBtn, comentarBtn);

        const curtidas = document.createElement("p");
        curtidas.className = "curtidas";
        curtidas.textContent = "0 curtidas";

        const descricao = document.createElement("p");
        descricao.textContent = legenda;

        const comentarios = document.createElement("div");
        comentarios.className = "comentarios";

        post.append(
            titulo, foto, acoes, curtidas,
            descricao, comentarios
        );

        document.getElementById("feed").prepend(post);

        document.getElementById("nome").value = "";
        document.getElementById("imagem").value = "";
        document.getElementById("legenda").value = "";

    } catch {
        alert("Digite um endereço de imagem válido!");
    }
}

document.getElementById("pesquisa").addEventListener("input", function() {
    const termo = this.value.toLowerCase();

    document.querySelectorAll(".post").forEach(function(post) {
        post.style.display = post.innerText.toLowerCase()
            .includes(termo) ? "block" : "none";
    });
});
