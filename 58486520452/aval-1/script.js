// Mensagem de boas-vindas
alert("Bem-vindo ao meu site!");

// Botão para mudar o tema
function mudarTema() {
    document.body.style.backgroundColor = "#dbeafe";
    document.body.style.color = "#1e3a8a";
}

// Mostrar uma mensagem
function enviarMensagem() {
    alert("Obrigado por visitar meu site!");
}

// Mostrar o horário
function mostrarHorario() {
    let agora = new Date();
    alert("Horário atual: " + agora.toLocaleTimeString("pt-BR"));