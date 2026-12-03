
// Mensagem de boas-vindas
function mostrarMensagem() {
    alert("Olá! Obrigado por visitar meu site!");
}

// Mudar a cor do fundo
function mudarFundo() {
    document.body.style.backgroundColor = "#bbf7d0";
}

// Mostrar data atual
function mostrarData() {
    let data = new Date();
    alert(data.toLocaleDateString("pt-BR"));
}