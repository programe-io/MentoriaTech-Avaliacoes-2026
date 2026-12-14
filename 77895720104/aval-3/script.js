
// INSTACLONE - JAVASCRIPT

// CURTIR PUBLICAÇÃO
function curtir(botao) {
    const post = botao.closest(".post");
    const likes = post.querySelector(".likes");

    let quantidade = Number(
        likes.dataset.quantidade || 120
    );

    const curtido = botao.classList.toggle("curtido");

    if (curtido) {
        quantidade++;
        botao.innerHTML = "❤️";
    } else {
        quantidade--;
        botao.innerHTML = "♡";
    }

    likes.dataset.quantidade = quantidade;
    likes.innerText = quantidade + " curtidas";
}

// COMENTAR
function comentar(botao) {
    const post = botao.closest(".post");

    const comentario = prompt("Digite seu comentário:");

    if (comentario && comentario.trim()) {
        const novoComentario = document.createElement("p");

        novoComentario.innerHTML =
            "<strong>Você:</strong> " +
            comentario.replace(/</g, "&lt;")
                      .replace(/>/g, "&gt;");

        post.appendChild(novoComentario);
    }
}

// ABRIR MODAL
function abrirPublicacao() {
    document.getElementById("modal").style.display = "flex";
}

// FECHAR MODAL
function fecharPublicacao() {
    document.getElementById("modal").style.display = "none";
}

// CRIAR PUBLICAÇÃO
function publicar() {
    const nome = document.getElementById("nome").value.trim();
    const imagem = document.getElementById("imagem").value.trim();
    const legenda = document.getElementById("legenda").value.trim();

    if (!nome || !imagem) {
        alert("Preencha seu nome e o link da imagem!");
        return;
    }

    try {
        const url = new URL(imagem);

        if (!["http:", "https:"].includes(url.protocol)) {
            throw new Error("URL inválida");
        }
    } catch {
        alert("Digite um endereço de imagem válido!");
        return;
    }

    const post = document.createElement("article");
    post.className = "post";

    const cabecalho = document.createElement("div");
    cabecalho.className = "post-header";

    const avatar = document.createElement("img");
    avatar.src = "https://i.pravatar.cc/100?img=12";
    avatar.alt = "Foto de perfil";

    const usuario = document.createElement("strong");
    usuario.textContent = nome;

    const foto = document.createElement("img");
    foto.className = "post-image";
    foto.src = url.href;
    foto.alt = "Publicação de " + nome;

    const acoes = document.createElement("div");
    acoes.className = "actions";

    const botaoCurtir = document.createElement("button");
    botaoCurtir.textContent = "♡";
    botaoCurtir.onclick = function() {
        curtir(botaoCurtir);
    };

    const botaoComentar = document.createElement("button");
    botaoComentar.textContent = "💬";
    botaoComentar.onclick = function() {
        comentar(botaoComentar);
    };

    const botaoEnviar = document.createElement("button");
    botaoEnviar.textContent = "➤";

    const curtidas = document.createElement("p");
    curtidas.className = "likes";
    curtidas.dataset.quantidade = "0";
    curtidas.textContent = "0 curtidas";

    const texto = document.createElement("p");
    const legendaUsuario = document.createElement("strong");
    legendaUsuario.textContent = nome + " ";
    texto.append(legendaUsuario, document.createTextNode(legenda));

    cabecalho.append(avatar, usuario);
    acoes.append(botaoCurtir, botaoComentar, botaoEnviar);

    post.append(cabecalho, foto, acoes, curtidas, texto);

    document.getElementById("feed").prepend(post);

    fecharPublicacao();

    document.getElementById("nome").value = "";
    document.getElementById("imagem").value = "";
    document.getElementById("legenda").value = "";

    alert("Publicação criada com sucesso! 📸");
}
