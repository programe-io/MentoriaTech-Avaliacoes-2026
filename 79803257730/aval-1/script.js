
alert("🎮 Bem-vindo ao jogo!");

let numeroSecreto = Math.floor(Math.random() * 10) + 1;

let tentativa = Number(
    prompt("Escolha um número de 1 até 10:")
);

if (tentativa === numeroSecreto) {
    alert("🎉 Parabéns! Você acertou!");
} else {
    alert("❌ Você errou!");
    alert("O número secreto era " + numeroSecreto);
}
