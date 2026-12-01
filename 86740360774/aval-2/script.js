
// Mensagem de boas-vindas
function boasVindas() {
    alert("Bem-vindo ao Mundo dos Games! 🎮");
}

// Mudar para o modo escuro
function modoEscuro() {
    document.body.classList.toggle("escuro");
}

// Contador de cliques
let contador = 0;

function contarCliques() {
    contador++;
    document.getElementById("contador").innerText = contador;
}
