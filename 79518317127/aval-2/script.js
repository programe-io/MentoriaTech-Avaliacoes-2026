
// FUNÇÃO DA MENSAGEM FINAL

function mensagemFinal() {

    const mensagem = document.getElementById("mensagem");

    mensagem.innerHTML =
        "✨ Nunca desista dos seus sonhos! " +
        "O conhecimento é a chave para um futuro melhor. " +
        "Obrigada pela atenção! ❤️";

}

// EFEITO DE ENTRADA DAS SEÇÕES

const secoes = document.querySelectorAll(".secao");

const observador = new IntersectionObserver((entradas) => {

    entradas.forEach((entrada) => {

        if (entrada.isIntersecting) {

            entrada.target.classList.add("visivel");

        }

    });

}, {
    threshold: 0.15
});

secoes.forEach((secao) => {
    observador.observe(secao);
});

// ANO AUTOMÁTICO NO CONSOLE

console.log(
    "Apresentação de Larrysse Beatriz Nogueira da Silva"
);
