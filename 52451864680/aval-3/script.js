
// MENSAGEM DE BOAS-VINDAS
function boasVindas() {
    alert("Olá! Seja bem-vindo ao meu site!");
}

// ALTERAR TEXTO
function alterarTexto() {
    document.getElementById("mensagem").innerHTML =
        "Texto alterado com sucesso!";
}

// ALTERAR COR DO FUNDO
function mudarCor() {
    document.body.style.backgroundColor = "#d6eaff";
}

// MOSTRAR DATA E HORA
function mostrarData() {
    const agora = new Date();

    alert("Data e hora: " + agora.toLocaleString("pt-BR"));
}

// CONTADOR DE CLIQUES
let contador = 0;

function contarCliques() {
    contador++;

    document.getElementById("contador").innerHTML =
        "Cliques: " + contador;
}
