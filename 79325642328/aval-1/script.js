// Função para exibir uma mensagem
function saudacao() {
    let nome = prompt("Digite seu nome:");
    if (nome) {
        alert("Olá, " + nome + "! Seja bem-vindo(a)! 😊");
    } else {
        alert("Você não digitou nenhum nome!");
    }
}

// Cálculo simples
function somar(a, b) {
    return a + b;
}

console.log("A soma é: " + somar(10, 5));