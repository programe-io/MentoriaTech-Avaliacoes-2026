
// CURTIR PUBLICAÇÃO

function curtir(botao) {
    const post = botao.closest(".post");
    const likes = post.querySelector(".likes");

    let total = Number(
        likes.textContent.match(/\d+/)?.[0] || 0
    );

    if (botao.classList.contains("liked")) {
        total--;
        botao.classList.remove("liked");
        botao.textContent = "♡";
    } else {
        total++;
        botao.classList.add("liked");
        botao.textContent = "♥";
    }

    likes.textContent = total + " curtidas";
}

// COMENTAR PUBLICAÇÃO

function comentar(botao) {
    const comentario = prompt("Digite seu comentário:");

    if (!comentario || !comentario.trim()) {
        return;
    }

    const post = botao.closest(".post");

    const novoComentario = document.createElement("p");

    const usuario = document.createElement("strong");
    usuario.textContent = " meu_usuario ";

    novoComentario.append(
        usuario,
        document.createTextNode(comentario.trim())
    );

    post.appendChild(novoComentario);
}

// PUBLICAR FOTO

function publicar() {
    const legenda = document.getElementById("legenda").value.trim();
    const foto = document.getElementById("foto").value.trim();

    if (!legenda || !foto) {
        alert("Preencha a legenda e a URL da imagem!");
        return;
    }

    let url;

    try {
        url = new URL(foto);

        if (!["http:", "https:"].includes(url.protocol)) {
            throw new Error("URL inválida");
        }
    } catch {
        alert("Digite uma URL de imagem válida!");
        return;
    }

    const post = document.createElement("article");
    post.className = "post";

    const header = document.createElement("div");
    header.className = "post-header";

    const avatar = document.createElement("div");
    avatar.className = "avatar";
    avatar.textContent = "👤";

    const usuario = document.createElement("div");
    usuario.className = "usuario";

    const nome = document.createElement("strong");
    nome.textContent = "meu_usuario";

    usuario.append(nome);
    header.append(avatar, usuario);

    const imagem = document.createElement("img");
    imagem.className = "post-img";
    imagem.src = url.href;
    imagem.alt = "Foto publicada";

    imagem.onerror = () => {
        alert("Não foi possível carregar a imagem.");
        post.remove();
    };

    const acoes = document.createElement("div");
    acoes.className = "post-actions";

    const like = document.createElement("button");
    like.textContent = "♡";
    like.onclick = () => curtir(like);

    const comentario = document.createElement("button");
    comentario.textContent = "💬";
    comentario.onclick = () => comentar(comentario);

    const enviar = document.createElement("button");
    enviar.textContent = "➤";

    const salvar = document.createElement("button");
    salvar.textContent = "♧";
    salvar.className = "salvar";

    acoes.append(like, comentario, enviar, salvar);

    const quantidade = document.createElement("p");
    quantidade.className = "likes";
    quantidade.textContent = "0 curtidas";

    const texto = document.createElement("p");
    const usuarioPost = document.createElement("strong");

    usuarioPost.textContent = "meu_usuario ";
    texto.append(usuarioPost, document.createTextNode(legenda));

    post.append(
        header,
        imagem,
        acoes,
        quantidade,
        texto
    );

    const feed = document.querySelector(".feed");
    feed.prepend(post);

    document.getElementById("legenda").value = "";
    document.getElementById("foto").value = "";
}
