
function publicar() {
    const nome = document.getElementById("nome").value.trim();
    const mensagem = document.getElementById("mensagem").value.trim();

    if (nome === "" || mensagem === "") {
        alert("Preencha seu nome e sua publicação!");
        return;
    }

    const novoPost = document.createElement("article");

    novoPost.className = "post";

    const titulo = document.createElement("h3");
    titulo.textContent = nome + " 🥋";

    const texto = document.createElement("p");
    texto.textContent = mensagem;

    const botaoCurtir = document.createElement("button");
    botaoCurtir.textContent = "❤️ Curtir 0";
    botaoCurtir.onclick = function() {
        curtir(botaoCurtir);
    };

    const botaoComentar = document.createElement("button");
    botaoComentar.textContent = "💬 Comentar";
    botaoComentar.onclick = comentar;

    novoPost.append(titulo, texto, botaoCurtir, botaoComentar);

    document.getElementById("listaPosts").prepend(novoPost);

    document.getElementById("nome").value = "";
    document.getElementById("mensagem").value = "";

    alert("Publicação realizada com sucesso!");
}

function curtir(botao) {
    let quantidade = Number(
        botao.textContent.match(/\d+/)[0]
    );

    quantidade++;

    botao.textContent = "❤️ Curtir " + quantidade;
}

function comentar() {
    const comentario = prompt("Digite seu comentário:");

    if (comentario && comentario.trim() !== "") {
        alert("Comentário enviado: " + comentario);
    }
}
