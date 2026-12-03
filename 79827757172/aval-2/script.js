
// Função para curtir publicação
function curtir(botao) {
    const contador = botao.nextElementSibling;
    let quantidade = Number(contador.dataset.likes || 0);

    if (botao.dataset.curtido === "sim") {
        quantidade--;
        botao.dataset.curtido = "nao";
        botao.textContent = "❤️ Curtir";
    } else {
        quantidade++;
        botao.dataset.curtido = "sim";
        botao.textContent = "💜 Curtido";
    }

    contador.dataset.likes = quantidade;
    contador.textContent = quantidade + " curtidas";
}

// Função para criar publicação
function publicar() {
    const texto = document.getElementById("texto");
    const feed = document.getElementById("feed");

    if (texto.value.trim() === "") {
        alert("Escreva algo antes de publicar!");
        return;
    }

    const post = document.createElement("article");
    post.className = "post";

    const titulo = document.createElement("h3");
    titulo.textContent = "Seu Nome";

    const mensagem = document.createElement("p");
    mensagem.textContent = texto.value;

    const botao = document.createElement("button");
    botao.className = "curtir";
    botao.textContent = "❤️ Curtir";
    botao.onclick = function() {
        curtir(botao);
    };

    const contador = document.createElement("span");
    contador.textContent = "0 curtidas";
    contador.dataset.likes = "0";

    post.append(titulo, mensagem, botao, contador);
    feed.prepend(post);

    texto.value = "";
}
