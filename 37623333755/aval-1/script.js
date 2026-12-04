
let numeros = [4, 1, 7, 3, 0, 2, 6, 5, 0];

function mostrarJogo() {
    const tabuleiro = document.getElementById("tabuleiro");

    tabuleiro.innerHTML = "";

    numeros.forEach((numero, indice) => {
        const botao = document.createElement("button");

        if (numero === 0) {
            botao.className = "numero vazio";
            botao.textContent = "";
        } else {
            botao.className = "numero";
            botao.textContent = numero;
            botao.onclick = () => selecionarNumero(indice);
        }

        tabuleiro.appendChild(botao);
    });
}

function selecionarNumero(indice) {
    let vazio = numeros.indexOf(0);

    // Só permite trocar com espaço vazio vizinho
    let mesmaLinha =
        Math.floor(indice / 3) === Math.floor(vazio / 3);

    let mesmaColuna =
        indice % 3 === vazio % 3;

    let vizinho =
        (mesmaLinha && Math.abs(indice - vazio) === 1) ||
        (mesmaColuna && Math.abs(indice - vazio) === 3);

    if (!vizinho) {
        document.getElementById("mensagem").textContent =
            "Escolha um número ao lado do espaço vazio!";
        return;
    }

    [numeros[indice], numeros[vazio]] =
        [numeros[vazio], numeros[indice]];

    mostrarJogo();
    verificarVitoria();
}

function verificarVitoria() {
    const mensagem = document.getElementById("mensagem");

    const vencedor = [1, 2, 3, 4, 5, 6, 7, 0, 0];

    if (numeros.every((n, i) => n === vencedor[i])) {
        mensagem.textContent = "🎉 Parabéns! Você venceu!";
    } else {
        mensagem.textContent = "Continue organizando os números!";
    }
}

function reiniciarJogo() {
    numeros = [4, 1, 7, 3, 0, 2, 6, 5, 0];

    document.getElementById("mensagem").textContent =
        "Organize os números de 1 até 7!";

    mostrarJogo();
}

mostrarJogo();
