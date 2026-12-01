
function jogar(tipo) {

    if (tipo === "memoria") {
        alert("Você escolheu o Jogo da Memória!");
    }

    else if (tipo === "cobrinha") {
        alert("Você escolheu o Jogo da Cobrinha!");
    }

    else if (tipo === "adivinhacao") {
        adivinharNumero();
    }

}

// JOGO DE ADIVINHAÇÃO

function adivinharNumero() {

    const numeroSecreto = Math.floor(Math.random() * 10) + 1;

    const tentativa = prompt(
        "Adivinhe um número entre 1 e 10:"
    );

    if (tentativa === null || tentativa.trim() === "") {
        return;
    }

    const numero = Number(tentativa);

    if (!Number.isInteger(numero) || numero < 1 || numero > 10) {
        alert("Digite um número inteiro entre 1 e 10!");
    }

    else if (numero === numeroSecreto) {
        alert("🎉 Parabéns! Você acertou!");
    }

    else {
        alert(
            "Não foi dessa vez! O número era " +
            numeroSecreto
        );
    }

}
