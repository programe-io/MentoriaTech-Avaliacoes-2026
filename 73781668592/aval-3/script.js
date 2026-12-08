const aulas = [
    {
        titulo: "Conhecendo as peças",
        conteudo: "O xadrez possui seis tipos de peças: Rei, Dama, Torre, Bispo, Cavalo e Peão. Cada jogador começa com 16 peças. O objetivo principal é dar xeque-mate no rei adversário."
    },
    {
        titulo: "Movimentos das peças",
        conteudo: "O Rei anda uma casa em qualquer direção. A Dama anda em linhas retas e diagonais. A Torre anda na horizontal e vertical. O Bispo anda nas diagonais. O Cavalo se movimenta em formato de L. O Peão avança e captura na diagonal."
    },
    {
        titulo: "Estratégias",
        conteudo: "Uma boa estratégia começa pelo controle do centro do tabuleiro, desenvolvimento das peças, proteção do rei e planejamento das jogadas. Pense sempre nas consequências de cada movimento."
    }
];

let pontos = 0;
let aulasConcluidas = [];
let perguntaAtual = 0;
let respondida = false;

const perguntas = [
    {
        pergunta: "Qual peça é a mais importante do xadrez?",
        opcoes: ["Dama", "Rei", "Torre"],
        correta: 1
    },
    {
        pergunta: "Qual peça se movimenta em formato de L?",
        opcoes: ["Bispo", "Peão", "Cavalo"],
        correta: 2
    },
    {
        pergunta: "Quantas peças cada jogador possui no início?",
        opcoes: ["16", "12", "20"],
        correta: 0
    },
    {
        pergunta: "Qual peça se movimenta somente nas diagonais?",
        opcoes: ["Torre", "Bispo", "Rei"],
        correta: 1
    },
    {
        pergunta: "Qual é o objetivo principal do xadrez?",
        opcoes: [
            "Capturar todos os peões",
            "Proteger a dama",
            "Dar xeque-mate"
        ],
        correta: 2
    }
];

function abrirAula(indice) {
    const aula = aulas[indice];

    document.getElementById("conteudo-aula").innerHTML =
        "<h3>" + aula.titulo + "</h3>" +
        "<p>" + aula.conteudo + "</p>";

    if (!aulasConcluidas.includes(indice)) {
        aulasConcluidas.push(indice);
        pontos += 20;
        atualizarProgresso();
    }
}

function carregarPergunta() {
    const pergunta = perguntas[perguntaAtual];

    document.getElementById("numero").textContent =
        "Pergunta " + (perguntaAtual + 1) +
        " de " + perguntas.length;

    document.getElementById("pergunta").textContent =
        pergunta.pergunta;

    const alternativas = document.getElementById("alternativas");

    alternativas.innerHTML = "";

    pergunta.opcoes.forEach((opcao, indice) => {
        const botao = document.createElement("button");

        botao.textContent = opcao;

        botao.addEventListener("click", () => responder(indice));

        alternativas.appendChild(botao);
    });

    document.getElementById("resultado").textContent = "";

    document.getElementById("proxima").hidden = true;

    respondida = false;
}

function responder(indice) {
    if (respondida) return;

    respondida = true;

    const pergunta = perguntas[perguntaAtual];

    if (indice === pergunta.correta) {
        document.getElementById("resultado").textContent =
            "✓ Resposta correta! Você ganhou 10 pontos.";

        pontos += 10;
    } else {
        document.getElementById("resultado").textContent =
            "✗ Resposta incorreta. A resposta certa é: " +
            pergunta.opcoes[pergunta.correta];
    }

    document.querySelectorAll("#alternativas button").forEach(botao => {
        botao.disabled = true;
    });

    atualizarProgresso();

    document.getElementById("proxima").hidden = false;

    document.getElementById("proxima").textContent =
        perguntaAtual === perguntas.length - 1
        ? "Ver resultado"
        : "Próxima pergunta";
}

function proximaPergunta() {
    if (!respondida) return;

    if (perguntaAtual < perguntas.length - 1) {
        perguntaAtual++;
        carregarPergunta();
    } else {
        document.getElementById("pergunta").textContent =
            "Quiz finalizado!";

        document.getElementById("alternativas").innerHTML = "";

        document.getElementById("resultado").textContent =
            "Você terminou o desafio e conquistou " + pontos + " pontos.";

        document.getElementById("proxima").hidden = false;

        document.getElementById("proxima").textContent =
            "Refazer quiz";

        document.getElementById("proxima").onclick = reiniciarQuiz;
    }
}

function reiniciarQuiz() {
    perguntaAtual = 0;
    respondida = false;

    document.getElementById("proxima").onclick = proximaPergunta;

    carregarPergunta();
}

function atualizarProgresso() {
    document.getElementById("pontos").textContent = pontos;

    document.getElementById("aulas-concluidas").textContent =
        aulasConcluidas.length;

    const porcentagem = Math.round(
        (aulasConcluidas.length / aulas.length) * 100
    );

    document.getElementById("barra-progresso").style.width =
        porcentagem + "%";

    document.getElementById("porcentagem").textContent =
        porcentagem + "% das aulas concluídas";
}

function reiniciarProgresso() {
    pontos = 0;
    aulasConcluidas = [];

    atualizarProgresso();

    document.getElementById("conteudo-aula").textContent =
        "Selecione uma aula para visualizar seu conteúdo.";
}

carregarPergunta();
atualizarProgresso();