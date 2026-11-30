const botao = document.querySelector("#botao");
const nome = document.querySelector("#nome");
const mensagem = document.querySelector("#mensagem");

botao.addEventListener("click", function() {
    if (nome.value.trim() === "") {
        mensagem.textContent = "Digite seu nome primeiro!";
    \} else {
        mensagem.textContent = "Olá, " + nome.value + "! Seja bem-vindo!";
    \}
\});