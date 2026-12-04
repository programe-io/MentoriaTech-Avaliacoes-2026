
function pedraPapelTesoura() {
    let opcoes = ["Pedra", "Papel", "Tesoura"];

    let jogador = prompt("Escolha: Pedra, Papel ou Tesoura");

    if (!jogador) return;

    jogador = jogador.trim().toLowerCase();

    let computador = opcoes[
        Math.floor(Math.random() * 3)
    ];

    if (!["pedra", "papel", "tesoura"].includes(jogador)) {
        alert("Escolha inválida!");
        return;
    }

    let escolha = jogador.charAt(0).toUpperCase() + jogador.slice(1);

    let resultado;

    if (escolha === computador) {
        resultado = "Empate!";
    } else if (
        (escolha === "Pedra" && computador === "Tesoura") ||
        (escolha === "Papel" && computador === "Pedra") ||
        (escolha === "Tesoura" && computador === "Papel")
    ) {
        resultado = "Você venceu!";
    } else {
        resultado = "O computador venceu!";
    }

    document.getElementById("resultado1").innerHTML =
        `Você: ${escolha}<br>Computador: ${computador}<br>${resultado}`;
}

// JOGO DA MEMÓRIA
function memoria() {
    let numeros = ["🍎", "🍌", "🍇", "🍓", "🍎", "🍌", "🍇", "🍓"];

    numeros.sort(() => Math.random() - 0.5);

    let escolha = prompt(
        "Memorize esta sequência:\n" + numeros.join(" ")
        + "\n\nDigite dois índices de 1 a 8 separados por vírgula:"
    );

    if (!escolha) return;

    let indices = escolha.split(",").map(Number);

    if (
        indices.length !== 2 ||
        indices[0] < 1 || indices[0] > 8 ||
        indices[1] < 1 || indices[1] > 8 ||
        indices[0] === indices[1]
    ) {
        alert("Escolha

function pedraPapelTesoura() {
    let opcoes = ["Pedra", "Papel", "Tesoura"];

    let jogador = prompt("Escolha: Pedra, Papel ou Tesoura");

    if (!jogador) return;

    jogador = jogador.trim().toLowerCase();

    let computador = opcoes[
        Math.floor(Math.random() * 3)
    ];

    if (!["pedra", "papel", "tesoura"].includes(jogador)) {
        alert("Escolha inválida!");
        return;
    }

    let escolha = jogador.charAt(0).toUpperCase() + jogador.slice(1);

    let resultado;

    if (escolha === computador) {
        resultado = "Empate!";
    } else if (
        (escolha === "Pedra" && computador === "Tesoura") ||
        (escolha === "Papel" && computador === "Pedra") ||
        (escolha === "Tesoura" && computador === "Papel")
    ) {
        resultado = "Você venceu!";
    } else {
        resultado = "O computador venceu!";
    }

    document.getElementById("resultado1").innerHTML =
        `Você: ${escolha}<br>Computador: ${computador}<br>${resultado}`;
}

// JOGO DA MEMÓRIA
function memoria() {
    let numeros = ["🍎", "🍌", "🍇", "🍓", "🍎", "🍌", "🍇", "🍓"];

    numeros.sort(() => Math.random() - 0.5);

    let escolha = prompt(
        "Memorize esta sequência:\n" + numeros.join(" ")
        + "\n\nDigite dois índices de 1 a 8 separados por vírgula:"
    );

    if (!escolha) return;

    let indices = escolha.split(",").map(Number);

    if (
        indices.length !== 2 ||
        indices[0] < 1 || indices[0] > 8 ||
        indices[1] < 1 || indices[1] > 8 ||
        indices[0] === indices[1]
    ) {
        alert("Escolha dois números diferentes de 1 a 8!");
        return;
    }

    let acertou = numeros[indices[0] - 1] === numeros[indices[1] - 1];

    document.getElementById("resultado2").innerText =
        acertou ? "Parabéns! Você encontrou um par!" :
        "Não foi dessa vez! Tente novamente.";
}

// ADIVINHE O NÚMERO
let secreto = Math.floor(Math.random() * 10) + 1;

function adivinhar() {
    let numero = Number(document.getElementById("numero").value);

    if (!numero || numero < 1 || numero > 10) {
        document.getElementById("resultado3").innerText =
            "Digite um número de 1 a 10!";
        return;
    }

    if (numero === secreto) {
        document.getElementById("resultado3").innerText =
            "🎉 Parabéns! Você acertou!";
        secreto = Math.floor(Math.random() * 10) + 1;
    } else if (numero < secreto) {
        document.getElementById("resultado3").innerText =
            "Tente um número maior!";
    } else {
        document.getElementById("resultado3").innerText =
            "Tente um número menor!";
    }
}
