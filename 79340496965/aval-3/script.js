
/* CURTIR PUBLICAÇÕES */

function curtir(botao) {
    const post = botao.closest(".post");
    const contador = post.querySelector(".likes span");

    let quantidade = Number(contador.textContent);

    if (botao.dataset.curtido === "sim") {
        quantidade--;
        botao.dataset.curtido = "nao";
        botao.textContent = "♡";
    } else {
        quantidade++;
        botao.dataset.curtido = "sim";
        botao.textContent = "❤️";
    }

    contador.textContent = quantidade;
}


/* COMENTÁRIOS */

function comentar(botao) {
    const post = botao.closest(".post");
    const comentarios = post.querySelector(".comentarios");

    const texto = prompt("Escreva seu comentário 💗");

    if (texto && texto.trim()) {
        const novoComentario = document.createElement("p");

        novoComentario.textContent = "🎀 Você: " + texto;
        novoComentario.style.padding = "8px 0";

        comentarios.appendChild(novoComentario);
    }
}


/* CRIAR PUBLICAÇÃO */

function criarPost() {
    const usuario = document.getElementById("usuario").value.trim();
    const legenda = document.getElementById("legenda").value.trim();
    const foto = document.getElementById("foto").value.trim();

    if (!usuario || !legenda) {
        alert("Preencha seu nome e sua legenda! 💗");
        return;
    }

    const post = document.createElement("article");
    post.className = "post";

    const cabecalho = document.createElement("div");
    cabecalho.className = "post-header";

    const avatar = document.createElement("div");
    avatar.className = "avatar";
    avatar.textContent = "🎀";

    const dados = document.createElement("div");

    const nome = document.createElement("strong");
    nome.textContent = usuario;

    const local = document.createElement("small");
    local.textContent = "Meu mundinho pink 💗";

    dados.append(nome, local);
    cabecalho.append(avatar, dados);

    const texto = document.createElement("p");
    texto.className = "caption";
    texto.textContent = legenda;

    post.append(cabecalho);

    if (foto) {
        try {
            const url = new URL(foto);

            if (!["https:", "http:"].includes(url.protocol)) {
                throw new Error("URL inválida");
            }

            const imagem = document.createElement("img");
            imagem.className = "post-img";
            imagem.src = url.href;
            imagem.alt = "Imagem publicada";

            post.appendChild(imagem);
        } catch {
            alert("Digite um link de imagem válido!");
            return;
        }
    }

    post.appendChild(texto);

    const acoes = document.createElement("div");
    acoes.className = "post-actions";

    const like = document.createElement("button");
    like.textContent = "♡";
    like.onclick = function() {
        curtir(this);
    };

    const contador = document.createElement("p");
    contador.className = "likes";
    contador.innerHTML = "💗 <span>0</span> curtidas";

    const comentario = document.createElement("button");
    comentario.textContent = "💬";
    comentario.onclick = function() {
        comentar(this);
    };

    acoes.append(like, comentario);

    const listaComentarios = document.createElement("div");
    listaComentarios.className = "comentarios";

    post.append(acoes, contador, listaComentarios);

    document.querySelector(".feed").prepend(post);

    document.getElementById("usuario").value = "";
    document.getElementById("legenda").value = "";
    document.getElementById("foto").value = "";

    alert("Sua publicação foi adicionada! 🎀💗");
}


/* MENSAGEM INICIAL */

console.log("🎀 Bem-vindo ao Hello Social!");
console.log("💗 Compartilhe amor e fofura!");
