
// Mensagem de boas-vindas
function boasVindas() {
    alert("Olá! Seja bem-vindo ao meu site!");
}

// Alterar o título da página
function alterarTitulo() {
    document.querySelector("h1").textContent =
        "Meu site com JavaScript!";
}

// Alterar a cor de fundo
function mudarCor() {
    document.body.style.backgroundColor = "#dbeafe";
}

// Mostrar data e hora
function mostrarData() {
    const agora = new Date();

    alert("Data e hora: " + agora.toLocaleString("pt-BR"));
}

// Contador de cliques
let contador = 0;

function contarCliques() {
    contador++;

    document.getElementById("contador").textContent =
        "Cliques: " + contador;
}
