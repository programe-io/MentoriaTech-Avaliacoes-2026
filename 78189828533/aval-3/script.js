
// Função para curtir uma publicação
function curtir(botao) {

    const post = botao.closest(".post");
    const contador = post.querySelector(".contador");

    let curtidas = Number(contador.textContent);

    if (botao.dataset.curtido === "true") {
        curtidas--;
        botao.dataset.curtido = "false";
        botao.textContent = "🤍";
    } else {
        curtidas++;
        botao.dataset.curtido = "true";
        botao.textContent = "❤️";
    }

    contador.textContent = curtidas;
}

// Função para comentar
function comentar() {

    const texto = prompt("Digite seu comentário:");

    if (texto && texto.trim() !== "") {
        alert("Comentário enviado: " + texto);
    }

}

// Função para criar uma publicação
function publicar() {

    const campo = document.getElementById("novaPostagem");
    const texto = campo.value.trim();

    if (texto === "") {
        alert("Digite alguma coisa antes de publicar!");
        return;
    }

    const feed = document.getElementById("feed");

    const postagem = document.createElement("article");

    postagem.className = "post bg-white rounded-lg mb-6";

    const cabecalho = document.createElement("div");
    cabecalho.className = "flex items-center gap-3 p-4";

    const nome = document.createElement("h3");
    nome.className = "font-bold";
    nome.textContent = "meu_perfil";

    cabecalho.appendChild(nome);

    const conteudo = document.createElement("div");
    conteudo.className = "p-4";

    const textoPost = document.createElement("p");
    textoPost.textContent = texto;

    const acoes = document.createElement("div");
    acoes.className = "flex gap-5 text-2xl mb-3 mt-3";

    const botaoCurtir = document.createElement("button");
    botaoCurtir.textContent = "❤️";
    botaoCurtir.onclick = function() {
        curtir(this);
    };

    const botaoComentar = document.createElement("button");
    botaoComentar.textContent = "💬";
    botaoComentar.onclick = comentar;

    acoes.appendChild(botaoCurtir);
    acoes.appendChild(botaoComentar);

    const curtidas = document.createElement("p");
    curtidas.className = "font-bold";

    const contador = document.createElement("span");
    contador.className = "contador";
    contador.textContent = "0";

    curtidas.appendChild(contador);
    curtidas.append(" curtidas");

    conteudo.appendChild(textoPost);
    conteudo.appendChild(acoes);
    conteudo.appendChild(curtidas);

    postagem.appendChild(cabecalho);
    postagem.appendChild(conteudo);

    feed.prepend(postagem);

    campo.value = "";

    alert("Publicação realizada com sucesso!");
}
