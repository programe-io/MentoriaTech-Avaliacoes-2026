
const nome = prompt("Qual é o seu nome?");

if (nome) {
    alert("Olá, " + nome + "! Seja bem-vindo ao meu site!");
} else {
    alert("Você não informou seu nome.");
}

function somar(a, b) {
    return a + b;
}

console.log("Resultado da soma:", somar(10, 20));

function mudarCor() {
    document.body.style.backgroundColor = "#222";
}
