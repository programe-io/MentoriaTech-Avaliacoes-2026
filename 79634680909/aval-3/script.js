
function curtir(botao) {
    if (botao.classList.contains("curtido")) {
        botao.classList.remove("curtido");
        botao.innerHTML = "🤍 Curtir";
    } else {
        botao.classList.add("curtido");
        botao.innerHTML = "❤️ Curtido";
    }
}

function comentar(botao) {
    const post = botao.closest(".post");
    const comentarios = post.querySelector(".comentarios");

    const texto = prompt("Digite seu comentário:");

    if (texto && texto.trim() !== "") {
        const novoComentario = document.createElement("p");
        novoComentario.textContent = "💬 " + texto;
        comentarios.appendChild(novoComentario);
    }
}

function compartilhar() {
    if (navigator.share) {
        navigator.share({
            title: "VaquejaGram",
            text: "Confira essa publicação de vaquejada!"
        });
    } else {
        alert("Compartilhamento não disponível neste navegador.");
    }
}

function publicar() {
    const nome = document.getElementById("nome").value.trim();
    const foto = document.getElementById("foto").value.trim();
    const legenda = document.getElementById("legenda").value.trim();

    if (!nome || !foto || !legenda) {
        alert("Preencha todos os campos!");
        return;
    }

    try {
        const url = new URL(foto);

        if (!["http:", "https:"].includes(url.protocol)) {
            throw new Error("URL inválida");
        }
    } catch {
        alert("Digite uma URL de imagem válida!");
        return;
    }

    const post = document.createElement("article");
    post.className = "post";

    const usuario = document.createElement("div");
    usuario.className = "usuario";

    const avatar = document.createElement("div");
    avatar.className = "avatar";
    avatar.textContent = "🤠";

    const titulo = document.createElement("h3");
    titulo.textContent = nome.startsWith("@") ? nome : "@" + nome;

    usuario.append(avatar, titulo);

    const imagem = document.createElement("img");
    imagem.className = "foto-post";
    imagem.src = url.href;
    imagem.alt = "Publicação de vaquejada";

    imagem.onerror = function() {
        alert("Não foi possível carregar essa imagem.");
        post.remove();
    };

    const acoes = document.createElement("div");
    acoes.className = "acoes";

    const botaoCurtir = document.createElement("button");
    botaoCurtir.textContent = "🤍 Curtir";
    botaoCurtir.onclick = function() {
        curtir(this);
    };

    const botaoComentar = document.createElement("button");
    botaoComentar.textContent = "💬 Comentar";
    botaoComentar.onclick = function() {
        comentar(this);
    };

    const botaoCompartilhar = document.createElement("button");
    botaoCompartilhar.textContent = "📤 Compartilhar";
    botaoCompartilhar.onclick = compartilhar;

    acoes.append(botaoCurtir, botaoComentar, botaoCompartilhar);

    const texto = document.createElement("p");
    texto.className = "legenda";

    const autor = document.createElement("strong");
    autor.textContent = titulo.textContent + " ";

    texto.append(autor, document.createTextNode(legenda));

    const areaComentarios = document.createElement("div");
    areaComentarios.className = "comentarios";

    post.append(usuario, imagem, acoes, texto, areaComentarios);

    document.getElementById("feed").prepend(post);

    document.getElementById("nome").value = "";
    document.getElementById("foto").value = "";
    document.getElementById("legenda").value = "";

    alert("Publicação criada com sucesso! 🤠");
}

// Pesquisa de vaqueiros e publicações
document.getElementById("pesquisa").addEventListener("input", function() {
    const busca = this.value.toLowerCase();

    document.querySelectorAll(".post").forEach(post => {
        post.style.display = post.textContent.toLowerCase().includes(busca)
            ? "block"
            : "none";
    });
});
