// Mensagem de boas-vindas
alert("Bem-vindo ao meu site!");

// Função para o botão
function mostrarMensagem() {
    alert("Você clicou no botão! Seja bem-vindo!");
}

// Alterar o título da página
document.querySelector("h1").innerText = "Meu Site com JavaScript";

// Mudar a cor de fundo
function mudarCor() {
    document.body.style.backgroundColor = "#222222";
}

// Exibir data e hora
function mostrarData() {
    let agora = new Date();
    alert("Data e hora: " + agora.toLocaleString("pt-BR"));
}