
function adivinhar() {
    const numero = Math.floor(Math.random() * 100) + 1;
    let tentativas = 0;

    while (true) {
        let palpite = prompt("Adivinhe um número de 1 a 100:");

        if (palpite === null) return;

        palpite = Number(palpite);

        if (!Number.isInteger(palpite) || palpite < 1 || palpite > 100) {
            alert("Digite um número válido!");
            continue;
        }

        tentativas++;

        if (palpite === numero) {
            alert("Parabéns! Você acertou em " + tentativas + " tentativas!");
            break;
        } else if (palpite < numero) {
            alert("Tente um número MAIOR!");
        } else {
            alert("Tente um número MENOR!");
        }
    }
}

function pedraPapelTesoura() {
    const opcoes = ["Pedra", "Papel", "Tesoura"];

    const jogador = prompt("Escolha: Pedra, Papel ou Tesoura");

    if (!jogador) return;

    const escolha = jogador.toLowerCase();

    if (!["pedra", "papel", "tesoura"].includes(escolha)) {
        alert("Escolha inválida!");
        return;
    }

    const computador = opcoes[
        Math.floor(Math.random() * 3)
    ].toLowerCase();

    let resultado;

    if (escolha === computador) {
        resultado = "Empate!";
    } else if (
        (escolha === "pedra" && computador === "tesoura") ||
        (escolha === "papel" && computador === "pedra") ||
        (escolha === "tesoura" && computador === "papel")
    ) {
        resultado = "Você venceu!";
    } else {
        resultado = "O computador venceu!";
    }

    alert(
        "Você: " + escolha +
        "\nComputador: " + computador +
        "\n" + resultado
    );
}

function memoria() {
    const emojis = ["🐶", "🐱", "🐸", "🦊", "🐶", "🐱", "🐸", "🦊"];

    let cartas = emojis.sort(() => Math.random() - 0.5);
    let escolha = [];
    let encontrados = [];

    while (encontrados.length < 8) {
        let texto = cartas.map((c, i) =>
            encontrados.includes(i) ? c : (i + 1)
        ).join(" | ");

        let numero = Number(prompt(
            "JOGO DA MEMÓRIA\n\n" +
            texto +
            "\n\nEscolha uma carta de 1 a 8:"
        ));

        if (!Number.isInteger(numero) || numero < 1 || numero > 8) {
            alert("Carta inválida!");
            continue;
        }

        let indice = numero - 1;

        if (encontrados.includes(indice) || escolha.includes(indice)) {
            alert("Essa carta já foi escolhida!");
            continue;
        }

        escolha.push(indice);

        if (escolha.length === 2) {
            if (cartas[escolha[0]] === cartas[escolha[1]]) {
                encontrados.push(...escolha);
                alert("Par encontrado!");
            } else {
                alert("Não são iguais. Tente novamente!");
            }

            escolha = [];
        }
    }

    alert("🏆 Parabéns! Você encontrou todos os pares!");
}
