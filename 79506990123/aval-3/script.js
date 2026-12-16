// Variáveis
let contador = 0;

// Função para incrementar o contador
function incrementar() {
    contador++;
    console.log("Contador: " + contador);
}

// Função para verificar se um número é par ou ímpar
function verificarParImpar(numero) {
    if (numero % 2 === 0) {
        return numero + " é par!";
    } else {
        return numero + " é ímpar!";
    }
}

// Array de nomes
let nomes = ["Ana", "Bruno", "Carla", "Daniel"];

// Percorrendo o array
nomes.forEach(nome => {
    console.log("Olá, " + nome + "!");
});

// Chamando as funções
incrementar();
incrementar();
alert(verificarParImpar(7));
