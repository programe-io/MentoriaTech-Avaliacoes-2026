```
// Variáveis
let numero1 = 10;
let numero2 = 5;

// Função de soma
function somar(n1, n2) {
    return n1 + n2;
}

// Função para mostrar mensagem
function mostrarMensagem(nome) {
    console.log("Olá, " + nome + "!");
}

// Array
let carros = ["Fiat", "Ford", "Chevrolet"];

// Chamando as funções
let resultado = somar(numero1, numero2);
alert("O resultado da soma é: " + resultado);

mostrarMensagem("João");

carros.forEach(carro => {
    console.log("Carro: " + carro);
});
```