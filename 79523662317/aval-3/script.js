
// SISTEMA DE AVALIAÇÃO

// Selecionar elementos da página
const formulario = document.querySelector("form");
const campoNome = document.querySelector('input[name="nome"]');
const campoNota = document.querySelector('select[name="nota"]');
const campoComentario = document.querySelector(
    'textarea[name="comentario"]'
);

// Contador de avaliações
let totalAvaliacoes = 0;
let somaNotas = 0;

// Validar formulário
formulario.addEventListener("submit", function(event) {

    const nome = campoNome.value.trim();
    const nota = Number(campoNota.value);
    const comentario = campoComentario.value.trim();

    if (nome === "" || comentario === "" || nota < 1 || nota > 5) {
        event.preventDefault();

        alert("Por favor, preencha todos os campos corretamente!");
        return;
    }

    alert("Sua avaliação foi enviada com sucesso!");

});

// EFEITO NOS CAMPOS
const campos = document.querySelectorAll(
    "input, select, textarea"
);

campos.forEach(function(campo) {

    campo.addEventListener("focus", function() {
        campo.style.backgroundColor = "#f0f4ff";
    });

    campo.addEventListener("blur", function() {
        campo.style.backgroundColor = "#ffffff";
    });

});

// EFEITO NO BOTÃO
const botao = document.querySelector("button");

botao.addEventListener("mouseover", function() {
    botao.style.transition = "0.3s";
});

botao.addEventListener("click", function() {
    botao.style.opacity = "0.8";

    setTimeout(function() {
        botao.style.opacity = "1";
    }, 200);
});

// ANIMAÇÃO DOS CARTÕES
const cartoes = document.querySelectorAll(".card");

cartoes.forEach(function(cartao, indice) {

    cartao.style.animationDelay = (indice * 0.2) + "s";

});

// MOSTRAR DATA ATUAL
const rodape = document.querySelector("footer");

if (rodape) {
    const data = new Date();

    const dataFormatada = data.toLocaleDateString("pt-BR");

    const paragrafo = document.createElement("p");

    paragrafo.textContent = "Data de acesso: " + dataFormatada;

    rodape.appendChild(paragrafo);
}

console.log("Sistema de avaliação carregado!");
