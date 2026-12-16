// Exemplo 1 - Mensagem no console
console.log("Olá! Este é um código JavaScript!");

// Exemplo 2 - Variáveis
let nome = "Maria";
let idade = 22;
console.log(`Nome: ${nome}, Idade: ${idade}`);

// Exemplo 3 - Função
function somar(a, b) {
    return a + b;
}

let resultado = somar(5, 3);
alert("A soma é: " + resultado);

// Exemplo 4 - Evento de clique
document.getElementById("meuBotao").addEventListener("click", function() {
    document.getElementById("mensagem").textContent = "Você clicou no botão!";
});
