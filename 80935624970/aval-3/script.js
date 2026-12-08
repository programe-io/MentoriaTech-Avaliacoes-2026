// Mensagem inicial

console.log("Bem-vindo ao meu site!");

// Variáveis

let nome = "Meu Portfólio";

let visitas = 0;

// Função de boas-vindas

function boasVindas() {

    alert("Seja bem-vindo ao " + nome + "!");

}

// Contador de visitas

function adicionarVisita() {

    visitas++;

    document.getElementById("visitas").innerText =

        "Número de visitas: " + visitas;

}

// Mostrar mensagem

function mostrarMensagem() {

    alert("Obrigado por conhecer meu projeto!");