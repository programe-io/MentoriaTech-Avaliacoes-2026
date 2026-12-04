
// GABARITO DA ATIVIDADE

const respostas = {
    q1: "a",
    q2: "b",
    q3: "c",
    q4: "b",
    q5: "c"
};

// EXPLICAÇÕES DAS RESPOSTAS

const explicacoes = {
    q1: "Aslan é o sujeito da oração.",
    q2: "Deu é o verbo da frase.",
    q3: "Caneco é o objeto direto.",
    q4: "A Luiz é o objeto indireto.",
    q5: "Dar é um verbo transitivo direto e indireto."
};

// CORRIGIR AS PERGUNTAS

document.getElementById("quiz").addEventListener("submit", function(event) {

    event.preventDefault();

    let pontos = 0;

    let total = 5;

    let resultado = document.getElementById("resultado");

    resultado.innerHTML = "";

    for (let i = 1; i <= total; i++) {

        let resposta = document.querySelector(
            `input[name="q${i}"]:checked`
        );

        let correta = respostas["q" + i];

        let linha = document.createElement("p");

        if (resposta === null) {

            linha.textContent = "Questão " + i + ": Não respondida.";

            linha.className = "errado";

        } else if (resposta.value === correta) {

            pontos++;

            linha.textContent =
                "Questão " + i + ": Correta! " +
                explicacoes["q" + i];

            linha.className = "correto";

        } else {

            linha.textContent =
                "Questão " + i + ": Incorreta! " +
                explicacoes["q" + i];

            linha.className = "errado";

        }

        resultado.appendChild(linha);

    }

    // MOSTRAR NOTA

    let titulo = document.createElement("h2");

    titulo.textContent =
        "Você acertou " + pontos + " de " + total + " questões!";

    resultado.prepend(titulo);

    // MENSAGEM FINAL

    let mensagem = document.createElement("p");

    if (pontos === 5) {

        mensagem.textContent = "Parabéns! Nota máxima! 🏆";

    } else if (pontos >= 3) {

        mensagem.textContent = "Muito bem! Continue estudando! 📚";

    } else {

        mensagem.textContent = "Estude mais um pouco e tente novamente! 💪";

    }

    resultado.appendChild(mensagem);

    // LIBERAR BOTÃO DE REFAZER

    document.getElementById("refazer").hidden = false;

    document.querySelector(".btn").disabled = true;

});


// REFAZER A ATIVIDADE

function refazerQuiz() {

    document.getElementById("quiz").reset();

    document.getElementById("resultado").innerHTML = "";

    document.getElementById("refazer").hidden = true;

    document.querySelector(".btn").disabled = false;

}

