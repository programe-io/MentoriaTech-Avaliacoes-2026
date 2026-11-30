
function curtir(botao) {
    const post = botao.closest(".post");
    const likes = post.querySelector(".likes");

    let quantidade = Number(
        likes.textContent.match(/\d+/)?.[0] || 0
    );

    if (botao.classList.contains("curtido")) {
        quantidade--;
        botao.classList.remove("curtido");
        botao.textContent = "♡";
    } else {
        quantidade++;
        botao.classList.add("curtido");
        botao.textContent = "❤️";
    }

    likes.textContent = quantidade + " curtidas";
}

function comentar(botao) {
    const post = botao.closest(".post");
    const area = post.querySelector(".comentarios");

    let campo = area.querySelector("input");

    if (!campo) {
        campo = document.createElement("input");
        campo.placeholder = "Escreva um comentário...";
        area.appendChild(campo);

        const enviar = document.createElement("button");
        enviar.textContent = "Enviar";

        enviar.onclick = function() {
            const texto = campo.value.trim();

            if (texto === "") return;

            const comentario = document.createElement("p");
            comentario.textContent = "👤 Você: " + texto;

            area.insertBefore(comentario, campo);
            campo.value = "";
        };

        area.appendChild(enviar);
    }

    campo.focus();
}

function publicar() {
    const legenda = document.getElementById("legenda");
    const imagem = document.getElementById("imagem");

    const texto = legenda.value.trim();
    const url = imagem.value.trim();

    if (!texto || !url) {
        alert("Preencha a legenda e o link da imagem!");
        return;
    }

    try {
        const endereco = new URL(url);

        if (!["http:", "https:"].includes(endereco.protocol)) {
            throw new Error("URL inválida");
        }
    } catch {
        alert("Digite um link de imagem válido!");
        return;
    }

    const post = document.createElement("article");
    post.className = "post";

    const topo = document.createElement("div");
    topo.className = "post-header";

    const foto = document.createElement("img");
    foto.src = "https://i.pravatar.cc/100?img=12";
    foto.alt = "Perfil";

    const nome = document.createElement("strong");
    nome.textContent = "meu_perfil";

    const menu = document.createElement("span");
    menu.textContent = "•••";

    topo.append(foto, nome, menu);

    const fotoPost = document.createElement("img");
    fotoPost.className = "post-image";
    fotoPost.src = url;
    fotoPost.alt = "Publicação";
    fotoPost.onerror = () => alert("Não foi possível carregar a imagem.");

    const acoes = document.createElement("div");
    acoes.className = "post-actions";

    const curtirBtn = document.createElement("button");
    curtirBtn.textContent = "♡";
    curtirBtn.onclick = () => curtir(curtirBtn);

    const comentarBtn = document.createElement("button");
    comentarBtn.textContent = "💬";
    comentarBtn.onclick = () => comentar(comentarBtn);

    const compartilharBtn = document.createElement("button");
    compartilharBtn.textContent = "➤";

    acoes.append(curtirBtn, comentarBtn, compartilharBtn);

    const likes = document.createElement("p");
    likes.className = "likes";
    likes.textContent = "0 curtidas";

    const descricao = document.createElement("p");
    descricao.className = "caption";

    const usuario = document.createElement("strong");
    usuario.textContent = "meu_perfil ";

    descricao.append(usuario, document.createTextNode(texto));

    const comentarios = document.createElement("div");
    comentarios.className = "comentarios";

    post.append(
        topo,
        fotoPost,
        acoes,
        likes,
        descricao,
        comentarios
    );

    document.getElementById("feed").prepend(post);

    legenda.value = "";
    imagem.value = "";
}
