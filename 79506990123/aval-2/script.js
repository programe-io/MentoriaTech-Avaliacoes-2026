// Função para calcular a soma de dois números
function somar(a, b) {
    return a + b;
}

// Variáveis
let nome = "Maria";
let idade = 25;

// Exibindo mensagem no console
console.log("Olá, " + nome + "! Você tem " + idade + " anos.");

// Chamando a função
let resultado = somar(10, 5);
alert("A soma é: " + resultado);

// Array
let frutas = ["Maçã", "Banana", "Laranja"];
frutas.forEach(fruta => {
    console.log("Fruta: " + fruta);
});
