
function curtir(botao) {
    const post = botao.closest(".post");
    const contador = post.querySelector(".likes");

    let curtidas = Number(contador.dataset.total || 0);

    if (botao.dataset.curtido === "sim") {
        curtidas--;
        botao.dataset.curtido = "nao";
        botao.innerHTML = "❤️";
    } else {
        curtidas++;
        botao.dataset.curtido = "sim";
        botao.innerHTML = "💖";
    }

    contador.dataset.total = curtidas;
    contador.innerHTML = curtidas + " curtidas";
}

function comentar(botao) {
    const post = botao.closest(".post");
    const campo = post.querySelector(".comentar input");
    const area = post.querySelector(".comentarios");

    if (campo.value.trim() === "") {
        alert("Digite um comentário!");
        return;
    }

    const comentario = document.createElement("p");
    comentario.textContent = "💬 " + campo.value;

    area.appendChild(comentario);
    campo.value = "";
}

function focarComentario(botao) {
    const post = botao.closest(".post");
    post.querySelector(".comentar input").focus();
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

        const post = document.createElement("article");
        post.className = "post";

        const usuario = document.createElement("div");
        usuario.className = "usuario";

        const titulo = document.createElement("strong");
        titulo.textContent = nome;

        const imagem = document.createElement("img");
        imagem.className = "foto-post";
        imagem.src = url.href;
        imagem.alt = nome;

        const descricao = document.createElement("p");
        descricao.textContent = legenda;

        const acoes = document.createElement("div");
        acoes.className = "acoes";

        const botaoCurtir = document.createElement("button");
        botaoCurtir.textContent = "❤️";
        botaoCurtir.onclick = function() {
            curtir(this);
        };

        const botaoComentar = document.createElement("button");
        botaoComentar.textContent = "💬";
        botaoComentar.onclick = function() {
            focarComentario(this);
        };

        acoes.append(botaoCurtir, botaoComentar);

        const likes = document.createElement("p");
        likes.className = "likes";
        likes.textContent = "0 curtidas";

        const comentarios = document.createElement("div");
        comentarios.className = "comentarios";

        const areaComentar = document.createElement("div");
        areaComentar.className = "comentar";

        const campo = document.createElement("input");
        campo.placeholder = "Adicione um comentário...";

        const enviar = document.createElement("button");
        enviar.textContent = "Enviar";
        enviar.onclick = function() {
            comentar(this);
        };

        areaComentar.append(campo, enviar);

        usuario.appendChild(titulo);

        post.append(
            usuario,
            imagem,
            acoes,
            likes,
            descricao,
            comentarios,
            areaComentar
        );

        document.getElementById("feed").prepend(post);

        document.getElementById("nome").value = "";
        document.getElementById("foto").value = "";
        document.getElementById("legenda").value = "";

        alert("Publicação criada com sucesso!");

    } catch (erro) {
        alert("Digite um endereço de imagem válido!");
    }
}
