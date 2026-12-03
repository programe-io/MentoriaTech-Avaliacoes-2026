
// PROJETO: MEU MUNDO 💜

// MENSAGEM SURPRESA
function mostrarMensagem() {

    let nome = prompt("Qual é o seu nome?");

    if (nome === null || nome.trim() === "") {

        alert("Você precisa digitar um nome!");

    } else {

        alert(
            "Olá, " + nome +
            "! Seja bem-vindo ao mundo da programação! 💻"
        );
    }
}

// CONTADOR DE CLIQUES
let contador = 0;

function adicionar() {

    contador++;

    document.getElementById("contador").textContent =
        "Cliques: " + contador;

    console.log("Você clicou " + contador + " vezes!");
}

// MENSAGENS NO CONSOLE
console.log("JavaScript iniciado com sucesso!");
console.log("Nunca pare de aprender! 💜");
