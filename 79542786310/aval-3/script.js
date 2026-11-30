
// Curtir publicação
function curtir(botao) {
    const post = botao.closest(".post");
    const likes = post.querySelector(".likes");

    let quantidade = Number(
        likes.textContent.match(/\d+/)?.[0] || 0
    );

    const curtido = botao.dataset.curtido === "true";

    if (curtido) {
        quantidade--;
        botao.textContent = "♡";
        botao.dataset.curtido = "false";
    } else {
        quantidade++;
        botao.textContent = "❤️";
        botao.dataset.curtido = "true";
    }

    likes.textContent = `❤️ ${quantidade} curtidas`;
}

// Comentar publicação
function comentar(botao) {
    const post = botao.closest(".post");
    const comentarios = post.querySelector(".comentarios");

    const texto = prompt("Digite seu comentário:");

    if (texto && texto.trim() !== "") {
        const novoComentario = document.createElement("p");

        novoComentario.textContent = "💬 " + texto.trim();

        comentarios.appendChild(novoComentario);
    }
}

// Criar nova publicação
function publicar() {
    const nome = document.getElementById("nome").value.trim();
    const fotoPerfil = document.getElementById("fotoPerfil").value.trim();
    const legenda = document.getElementById("legenda").value.trim();
    const imagem = document.getElementById("imagem").value.trim();

    if (!nome || !legenda || !imagem) {
        alert("Preencha nome, legenda e imagem!");
        return;
    }

    const post = document.createElement("article");
    post.className = "post";

    const cabecalho = document.createElement("div");
    cabecalho.className = "post-header";

    const avatar = document.createElement("img");
    avatar.src = fotoPerfil || "https://i.pravatar.cc/100";
    avatar.alt = "Foto de perfil";

    const usuario = document.createElement("strong");
    usuario.textContent = nome;

    cabecalho.append(avatar, usuario);

    const foto = document.createElement("img");
    foto.className = "post-img";
    foto.src = imagem;
    foto.alt = "Foto publicada";

    const acoes = document.createElement("div");
    acoes.className = "post-acoes";

    const curtirBtn = document.createElement("button");
    curtirBtn.textContent = "♡";
    curtirBtn.onclick = function() {
        curtir(this);
    };

    const comentarBtn = document.createElement("button");
    comentarBtn.textContent = "💬";
    comentarBtn.onclick = function() {
        comentar(this);
    };

    const compartilharBtn = document.createElement("button");
    compartilharBtn.textContent = "↗";

    acoes.append(curtirBtn, comentarBtn, compartilharBtn);

    const likes = document.createElement("p");
    likes.className = "likes";
    likes.textContent = "❤️ 0 curtidas";

    const descricao = document.createElement("p");
    const nomeUsuario = document.createElement("strong");
    nomeUsuario.textContent = nome + " ";

    descricao.append(nomeUsuario, document.createTextNode(legenda));

    const areaComentarios = document.createElement("div");
    areaComentarios.className = "comentarios";

    post.append(
        cabecalho,
        foto,
        acoes,
        likes,
        descricao,
        areaComentarios
    );

    document.getElementById("publicacoes")
        .prepend(post);

    document.getElementById("nome").value = "";
    document.getElementById("fotoPerfil").value = "";
    document.getElementById("legenda").value = "";
    document.getElementById("imagem").value = "";
}
