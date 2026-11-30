
// Mensagem de boas-vindas
window.addEventListener("load", function() {
    alert("Olá! Seja bem-vindo ao site do Francielio! ⚽");
});

// Botão de apresentação
function apresentar() {
    alert("Prazer, eu sou Francielio! Tenho 16 anos e adoro jogar bola! ⚽");
}

// Efeito no botão do Instagram
function instagram() {
    alert("Você será direcionado para meu Instagram: @010.motorzinho");
}

// Mostrar data e hora
function mostrarData() {
    const agora = new Date();

    document.getElementById("data").innerHTML =
        "📅 Data e hora: " + agora.toLocaleString("pt-BR");
}
