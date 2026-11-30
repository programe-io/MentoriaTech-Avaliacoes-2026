
// SISTEMA DE CURTIDAS

function curtir(botao) {
    const post = botao.closest(".post");
    const likes = post.querySelector(".likes");

    let quantidade = Number(
        post.dataset.likes || 120
    );

    const curtido = botao.dataset.curtido === "true";

    if (curtido) {
        quantidade--;
        botao.dataset.curtido = "false";
        botao.textContent = "♡";
        botao.style.color = "#262626";
    } else {
        quantidade++;
        botao.dataset.curtido = "true";
        botao.textContent = "♥";
        botao.style.color = "red";
    }

    post.dataset.likes = quantidade;
    likes.textContent = quantidade + " curtidas";
}

// SISTEMA DE COMENTÁRIOS

function comentar(botao) {
    const post = botao.closest(".post");
    const area = post.querySelector(".comentarios");

    if (area.querySelector("input")) {
        area.querySelector("input").focus();
        return;
    }

    const input = document.createElement("input");
    input.placeholder = "Adicione um comentário...";

    const enviar = document.createElement("button");
    enviar.textContent = "Enviar";

    enviar.onclick = function() {
        const texto = input.value.trim();

        if (!texto) return;

        const comentario = document.createElement("p");
        comentario.textContent = texto;

        area.appendChild(comentario);
        input.remove();
        enviar.remove();
    };

    area.append(input, enviar);
}

// CRIAR PUBLICAÇÃO

function publicarPost() {
    const nome = document
        .getElementById("nomeUsuario")
        .value.trim();

    const texto = document
        .getElementById("textoPost")
        .value.trim();

    const imagem = document
        .getElementById("imagemPost")
        .value.trim();

    if (!nome || !texto) {
        alert("Preencha seu nome e sua legenda!");
        return;
    }

    const post = document.createElement("article");
    post.className = "post";
    post.dataset.likes = "0";

    const header = document.createElement("div");
    header.className = "post-header";

    const avatar = document.createElement("img");
    avatar.src = "https://i.pravatar.cc/100?img=12";
    avatar.alt = "Foto de perfil";

    const usuario = document.createElement("strong");
    usuario.textContent = nome;

    const menu = document.createElement("span");
    menu.textContent = "•••";

    header.append(avatar, usuario, menu);

    let foto;

    if (imagem) {
        foto = document.createElement("img");
        foto.className = "post-image";
        foto.src = imagem;
        foto.alt = "Imagem da publicação";
    }

    const actions = document.createElement("div");
    actions.className = "post-actions";

    const likeButton = document.createElement("button");
    likeButton.textContent = "♡";
    likeButton.addEventListener("click", () => {
        curtir(likeButton);
    });

    const commentButton = document.createElement("button");
    commentButton.textContent = "💬";
    commentButton.addEventListener("click", () => {
        comentar(commentButton);
    });

    const shareButton = document.createElement("button");
    shareButton.textContent = "➤";

    actions.append(
        likeButton,
        commentButton,
        shareButton
    );

    const info = document.createElement("div");
    info.className = "post-info";

    const likes = document.createElement("strong");
    likes.className = "likes";
    likes.textContent = "0 curtidas";

    const legenda = document.createElement("p");
    const nomePost = document.createElement("strong");
    nomePost.textContent = nome + " ";

    legenda.append(nomePost, document.createTextNode(texto));

    const comentarios = document.createElement("div");
    comentarios.className = "comentarios";

    info.append(likes, legenda, comentarios);

    post.append(header);

    if (foto) {
        post.append(foto);
    }

    post.append(actions, info);

    document.getElementById("feed").prepend(post);

    document.getElementById("nomeUsuario").value = "";
    document.getElementById("textoPost").value = "";
    document.getElementById("imagemPost").value = "";
}
