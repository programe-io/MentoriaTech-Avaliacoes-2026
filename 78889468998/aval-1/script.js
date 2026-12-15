
// Mensagem de boas-vindas
window.onload = function() {
    alert("Seja bem-vindo à minha página Sobre Mim!");
};

// Botão de apresentação
function apresentar() {
    alert("Olá! Obrigado por visitar minha página. Espero que goste!");
}

// Alterar a cor de fundo
function mudarTema() {
    document.body.classList.toggle("tema-escuro");
}

// Mostrar data atual
function mostrarData() {
    const data = new Date();

    alert("Hoje é: " + data.toLocaleDateString("pt-BR"));
}
