
// Função para mostrar uma mensagem
function mostrarMensagem() {
    alert("Olá! Seja bem-vindo ao meu site!");
}

// Função para mudar o texto
function mudarTexto() {
    document.getElementById("texto").innerHTML =
        "O texto foi alterado com sucesso!";
}

// Função para mudar a cor de fundo
function mudarCor() {
    document.body.style.backgroundColor = "lightblue";
}

// Função para mostrar a data e hora
function mostrarData() {
    let data = new Date();

    document.getElementById("data").innerHTML =
        data.toLocaleString("pt-BR");
}

