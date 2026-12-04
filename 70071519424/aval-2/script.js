// Mensagem de boas-vindas
function boasVindas() {
    alert("Bem-vindo ao meu site!");
}

// Alterar o texto da página
function alterarTexto() {
    document.getElementById("titulo").innerHTML =
        "Texto alterado com sucesso!";
}

// Mostrar a data e hora
function mostrarData() {
    let agora = new Date();

    alert("Data e hora: " + agora.toLocaleString("pt-BR"));
}

// Mudar a cor de fundo
function mudarCor() {
    document.body.style.backgroundColor = "#243b55";