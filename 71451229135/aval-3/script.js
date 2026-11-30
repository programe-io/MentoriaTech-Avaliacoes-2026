JavaScript



// Selecionando elementos pelo ID
const titulo = document.getElementById("titulo");

const subtitulo = document.getElementById("subtitulo");

// Selecionando elementos pela classe
const paragrafo = document.querySelector(".mensagem");

// Alterando o título
function alterarTitulo() {

    titulo.textContent = "JavaScript manipulando o DOM!";

\}

// Alterando o parágrafo
function alterarTexto() {

    paragrafo.textContent =
        "O conteúdo foi alterado dinamicamente pelo JavaScript!";

\}

// Mostrando o conteúdo dos elementos
function mostrarConteudo() {

    const resultado = document.getElementById("resultado");

    resultado.textContent =
        "Título: " + titulo.textContent +
        " | Subtítulo: " + subtitulo.textContent +
        " | Parágrafo: " + paragrafo.textContent;

\}$0