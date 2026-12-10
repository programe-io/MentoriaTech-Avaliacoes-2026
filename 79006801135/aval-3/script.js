
function curtir(botao) {
    const post = botao.closest(".post");
    const likes = post.querySelector(".likes");

    let quantidade = Number(
        likes.textContent.match(/\d+/)[0]
    );

    if (botao.textContent === "♡") {
        quantidade++;
        botao.textContent = "❤️";
    } else {
        quantidade--;
        botao.textContent = "♡";
    }

    likes.textContent = quantidade + " curtidas";
}

function comentar(botao) {
    const post = botao.closest(".post");
    const area = post.querySelector(".comentarios");

    const mensagem = prompt("Escreva seu comentário:");

    if (mensagem && mensagem.trim() !== "") {
        const comentario = document.createElement("p");
        comentario.textContent = "💬 Você: " + mensagem;
        area.appendChild(comentario);
    }
}

function criarPost() {
    const mensagem = prompt("O que você deseja publicar?");

    if (mensagem && mensagem.trim() !== "") {
        const post = document.createElement("article");

        post.className = "post";

        const usuario = document.createElement("div");
        usuario.className = "usuario";

        const nome = document.createElement("strong");
        nome.textContent = "Você";

        usuario.textContent = "🥋 ";
        usuario.appendChild(nome);

        const descricao = document.createElement("p");
        descricao.textContent = mensagem;

        const imagem = document.createElement("div");
        imagem.className = "imagem";
        imagem.textContent = "🥋";

        const acoes = document.createElement("div");
        acoes.className = "acoes";

        const curtirBotao = document.createElement("button");
        curtirBotao.textContent = "♡";
        curtirBotao.onclick = function() {
            curtir(this);
        };

        const comentarBotao = document.createElement("button");
        comentarBotao.textContent = "💬";
        comentarBotao.onclick = function() {
            comentar(this);
        };

        acoes.append(curtirBotao, comentarBotao);

        const likes = document.createElement("p");
        likes.className = "likes";
        likes.textContent = "0 curtidas";

        const comentarios = document.createElement("div");
        comentarios.className = "comentarios";

        post.append(
            usuario,
            imagem,
            acoes,
            likes,
            descricao,
            comentarios
        );

        document.getElementById("feed").prepend(post);
    }
}
