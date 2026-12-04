
// Mostrar mensagem
alert("Olá! Bem-vindo!");

// Perguntar ao usuário
let nome = prompt("Qual é o seu nome?");

alert("Olá, " + nome + "!");

// Confirmar uma ação
let resposta = confirm("Deseja continuar?");

if (resposta) {
    alert("Você escolheu continuar!");
} else {
    alert("Você cancelou!");
}
