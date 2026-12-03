// Mensagem de boas-vindas
function boasVindas() {
    alert("Bem-vindo ao meu site!");
}

// Alterar texto de um elemento
function alterarTexto() {
    document.getElementById("titulo").innerHTML =
        "Olá! Texto alterado com sucesso!";
}

// Mudar a cor de fundo
function mudarCor() {
    document.body.style.backgroundColor = "#6c63ff";
}

// Mostrar data e hora
function mostrarData() {
    let agora = new Date();

    alert("Data e hora: " + agora.toLocaleString("pt-BR"));
}

// Contador de cliques
let contador = 0;

function contarCliques() {
    contador++;
    document.getElementById("contador").innerText = contador;
}