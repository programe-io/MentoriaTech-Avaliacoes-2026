
// Seleciona todas as publicações
const publicacoes = document.querySelectorAll("article");

// Função para curtir publicações
publicacoes.forEach((publicacao) => {

    const botaoCurtir = publicacao.querySelector("button");

    let curtidas = 0;

    botaoCurtir.addEventListener("click", () => {

        curtidas++;

        botaoCurtir.textContent = "❤️ Curtido (" + curtidas + ")";

    });

});

// Função para comentar
publicacoes.forEach((publicacao) => {

    const botoes = publicacao.querySelectorAll("button");
    const botaoComentar = botoes[1];

    botaoComentar.addEventListener("click", () => {

        const comentario = prompt("Digite seu comentário:");

        if (comentario !== null && comentario.trim() !== "") {

            const novoComentario = document.createElement("p");

            novoComentario.textContent = "💬 " + comentario;

            publicacao.appendChild(novoComentario);

        }

    });

});

// Mensagem ao carregar a página
window.addEventListener("load", () => {

    console.log("Feed carregado com sucesso!");

});
