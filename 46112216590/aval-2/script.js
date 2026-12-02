
// MENSAGEM DE BOAS-VINDAS
alert("Bem-vindo ao meu site!");

// SELECIONAR ELEMENTOS
const botao = document.querySelector("#meuBotao");
const titulo = document.querySelector("#titulo");

// FUNÇÃO DO BOTÃO
botao.addEventListener("click", function() {
    titulo.textContent = "Você clicou no botão!";

    titulo.style.color = "#00d4ff";

    titulo.style.transform = "scale(1.2)";

    console.log("Botão clicado com sucesso!");
});

// MENSAGEM NO CONSOLE
console.log("JavaScript carregado com sucesso!");

// FUNÇÃO DE DATA E HORA
function mostrarData() {
    const agora = new Date();

    console.log("Data e hora:", agora.toLocaleString("pt-BR"));
}

mostrarData();
