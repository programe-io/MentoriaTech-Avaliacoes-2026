
// Função para curtir publicação
function curtir(botao) {

    const post = botao.closest(".post");
    const curtidas = post.querySelector(".curtidas");

    if (botao.dataset.curtido === "true") {

        botao.innerText = "♡";
        botao.dataset.curtido = "false";

    } else {

        botao.innerText = "❤️";
        botao.dataset.curtido = "true";

    }
}

// Função para comentar
function comentar(botao) {

    const comentario = prompt("Digite seu comentário:");

    if (comentario && comentario.trim() !== "") {

        const post = botao.closest(".post");
        const areaComentarios = post.querySelector(".comentarios");

        const novoComentario = document.createElement("p");

        novoComentario.innerText = "💬 " + comentario;

        novoComentario.classList.add("text-sm", "mt-2");

        areaComentarios.appendChild(novoComentario);
    }
}

// Função para compartilhar
function compartilhar() {

    alert("Publicação compartilhada!");

}

// Função para criar publicação
function publicar() {

    const campo = document.getElementById("novaLegenda");

    const legenda = campo.value.trim();

    if (legenda === "") {

        alert("Digite uma legenda antes de publicar!");

        return;
    }

    const novaPublicacao = document.createElement("article");

    novaPublicacao.className = "post bg-white border rounded-lg mb-6";

    const cabecalho = document.createElement("div");
    cabecalho.className = "flex items-center gap-3 p-3";

    const usuario = document.createElement("strong");
    usuario.innerText = "voce";

    cabecalho.appendChild(usuario);

    const conteudo = document.createElement("div");
    conteudo.className = "p-4";

    const texto = document.createElement("p");
    texto.innerText = legenda;
    texto.className = "text-sm";

    const acoes = document.createElement("div");
    acoes.className = "flex gap-4 text-2xl mt-3";

    const botaoCurtir = document.createElement("button");
    botaoCurtir.innerText = "♡";
    botaoCurtir.onclick = function () {
        curtir(this);
    };

    const botaoComentar = document.createElement("button");
    botaoComentar.innerText = "💬";
    botaoComentar.onclick = function () {
        comentar(this);
    };

    const botaoCompartilhar = document.createElement("button");
    botaoCompartilhar.innerText = "➤";
    botaoCompartilhar.onclick = compartilhar;

    const areaComentarios = document.createElement("div");
    areaComentarios.className = "comentarios";

    acoes.appendChild(botaoCurtir);
    acoes.appendChild(botaoComentar);
    acoes.appendChild(botaoCompartilhar);

    conteudo.appendChild(texto);
    conteudo.appendChild(acoes);
    conteudo.appendChild(areaComentarios);

    novaPublicacao.appendChild(cabecalho);
    novaPublicacao.appendChild(conteudo);

    const feed = document.getElementById("feed");

    feed.prepend(novaPublicacao);

    campo.value = "";
}
