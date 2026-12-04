
// Mensagem de boas-vindas
alert("Bem-vindo ao meu site!");

// Função para mostrar uma mensagem
function mostrarMensagem() {
    alert("Olá! Você clicou no botão!");
}

// Mudar a cor de fundo da página
function mudarCor() {
    document.body.style.backgroundColor = "#ADD8E6";
}

// Mostrar e esconder um texto
function mostrarTexto() {
    const texto = document.getElementById("mensagem");

    if (texto.style.display === "none") {
        texto.style.display = "block";
    } else {
        texto.style.display = "none";
    }
}

// Mostrar a data atual
function mostrarData() {
    const data = new Date();

    document.getElementById("data").innerHTML =
        data.toLocaleDateString("pt-BR");
}
