
const campoPesquisa = document.getElementById("pesquisa");
const cards = document.querySelectorAll(".card");

const conteudo = document.getElementById("conteudoJogo");
const titulo = document.getElementById("tituloJogo");
const fechar = document.getElementById("fecharJogo");

// PESQUISAR JOGOS

campoPesquisa.addEventListener("input", function() {

    const texto = this.value.toLowerCase();
    let encontrados = 0;

    cards.forEach(card => {

        const nome = card.querySelector("h3").textContent.toLowerCase();

        if (nome.includes(texto)) {
            card.style.display = "block";
            encontrados++;
        } else {
            card.style.display = "none";
        }

    });

    document.getElementById("semResultado").hidden =
        encontrados > 0;

});

// FILTRAR CATEGORIAS

function filtrar(categoria) {

    campoPesquisa.value = "";

    let encontrados = 0;

    cards.forEach(card => {

        if (
            categoria === "todos" ||
            card.dataset.categoria === categoria
        ) {
            card.style.display = "block";
            encontrados++;
        } else {
            card.style.display = "none";
        }

    });

    document.getElementById("semResultado").hidden =
        encontrados > 0;
}

// ABRIR ÁREA DE JOGO

function iniciarJogo(nome) {

    titulo.textContent = nome;
    fechar.hidden = false;

    document.getElementById("areaJogo").scrollIntoView({
        behavior: "smooth"
    });

}

// FECHAR JOGO

function fecharJogo() {

    titulo.textContent = "Área de jogos";

    conteudo.innerHTML =
        "<p>Escolha um jogo acima para começar!</p>";

    fechar.hidden = true;

}

// JOGO DA ADIVINHAÇÃO

let numeroSecreto;
let tentativas;

function abrirAdivinhacao() {

    iniciarJogo("🔢 Adivinhe o Número");

    numeroSecreto = Math.floor(Math.random() * 20) + 1;
    tentativas = 0;

    conteudo.innerHTML = `
        <p>Descubra o número secreto entre 1 e 20!</p>

        <input type="number" id="palpite"
        min="1" max="20" placeholder="Digite seu palpite">

        <button onclick="verificarPalpite()">Verificar</button>

        <p id="resultado"></p>
        <p id="contador">Tentativas: 0</p>

        <button onclick="abrirAdivinhacao()">Recomeçar</button>
    `;

}

function verificarPalpite() {

    const campo = document.getElementById("palpite");
    const resultado = document.getElementById("resultado");

    const numero = Number(campo.value);

    if (!Number.isInteger(numero) || numero < 1 || numero > 20) {
        resultado.textContent = "Digite um número entre 1 e 20!";
        return;
    }

    tentativas++;

    if (numero === numeroSecreto) {

        resultado.textContent =
            "🎉 Parabéns! Você acertou em " + tentativas + " tentativas!";

    } else if (numero < numeroSecreto) {

        resultado.textContent = "O número secreto é MAIOR!";

    } else {

        resultado.textContent = "O número secreto é MENOR!";

    }

    document.getElementById("contador").textContent =
        "Tentativas: " + tentativas;

    campo.value = "";
    campo.focus();

}

// JOGO DA MEMÓRIA

let cartas = [];
let primeiraCarta = null;
let bloqueado = false;
let paresEncontrados = 0;

function abrirMemoria() {

    iniciarJogo("🧠 Jogo da Memória");

    cartas = ["🍎", "🚀", "⚽", "🐱", "🍎", "🚀", "⚽", "🐱"];

    cartas.sort(() => Math.random() - 0.5);

    primeiraCarta = null;
    bloqueado = false;
    paresEncontrados = 0;

    conteudo.innerHTML = `
        <p>Encontre os quatro pares de figuras iguais!</p>
        <p id="pontosMemoria">Pares encontrados: 0 de 4</p>
        <div class="cartas" id="tabuleiro"></div>
    `;

    const tabuleiro = document.getElementById("tabuleiro");

    cartas.forEach((figura, indice) => {

        const botao = document.createElement("button");

        botao.className = "carta";
        botao.textContent = "❔";

        botao.onclick = () => virarCarta(botao, figura);

        tabuleiro.appendChild(botao);

    });

}

function virarCarta(botao, figura) {

    if (
        bloqueado ||
        botao.classList.contains("acertada") ||
        botao === primeiraCarta
    ) {
        return;
    }

    botao.textContent = figura;

    if (primeiraCarta === null) {

        primeiraCarta = botao;

    } else {

        const segundaCarta = botao;

        if (primeiraCarta.textContent === segundaCarta.textContent) {

            primeiraCarta.classList.add("acertada");
            segundaCarta.classList.add("acertada");

            primeiraCarta = null;
            paresEncontrados++;

            document.getElementById("pontosMemoria").textContent =
                "Pares encontrados: " + paresEncontrados + " de 4";

            if (paresEncontrados === 4) {
                document.getElementById("pontosMemoria").textContent =
                    "🏆 Parabéns! Você encontrou todos os pares!";
            }

        } else {

            bloqueado = true;

            const anterior = primeiraCarta;
            primeiraCarta = null;

            setTimeout(() => {

                anterior.textContent = "❔";
                segundaCarta.textContent = "❔";

                bloqueado = false;

            }, 800);

        }

    }

}

// QUIZ DE CONHECIMENTOS

const perguntas = [
    {
        pergunta: "Qual é a capital do Brasil?",
        opcoes: ["São Paulo", "Brasília", "Rio de Janeiro"],
        resposta: 1
    },
    {
        pergunta: "Quantos dias tem uma semana?",
        opcoes: ["5 dias", "6 dias", "7 dias"],
        resposta: 2
    },
    {
        pergunta: "Qual planeta é conhecido como Planeta Vermelho?",
        opcoes: ["Marte", "Vênus", "Júpiter"],
        resposta: 0
    },
    {
        pergunta: "Quanto é 8 x 7?",
        opcoes: ["54", "56", "64"],
        resposta: 1
    },
    {
        pergunta: "Qual é o maior oceano do mundo?",
        opcoes: ["Atlântico", "Índico", "Pacífico"],
        resposta: 2
    }
];

let perguntaAtual = 0;
let pontuacao = 0;

function abrirQuiz() {

    iniciarJogo("📚 Quiz de Conhecimentos");

    perguntaAtual = 0;
    pontuacao = 0;

    mostrarPergunta();

}

function mostrarPergunta() {

    if (perguntaAtual >= perguntas.length) {

        conteudo.innerHTML = `
            <h2>🏆 Quiz finalizado!</h2>
            <p>Você acertou ${pontuacao} de ${perguntas.length} perguntas!</p>
            <button onclick="abrirQuiz()">Jogar novamente</button>
        `;

        return;

    }

    const pergunta = perguntas[perguntaAtual];

    conteudo.innerHTML = `
        <p>Pergunta ${perguntaAtual + 1} de ${perguntas.length}</p>
        <h3>${pergunta.pergunta}</h3>
        <div id="opcoes"></div>
        <p id="feedback"></p>
    `;

    const opcoes = document.getElementById("opcoes");

    pergunta.opcoes.forEach((opcao, indice) => {

        const botao = document.createElement("button");

        botao.textContent = opcao;

        botao.onclick = () => responderQuiz(indice);

        opcoes.appendChild(botao);

    });

}

function responderQuiz(indice) {

    const pergunta = perguntas[perguntaAtual];

    const botoes = document.querySelectorAll("#opcoes button");

    botoes.forEach(botao => botao.disabled = true);

    if (indice === pergunta.resposta) {

        pontuacao++;

        document.getElementById("feedback").textContent =
            "✅ Resposta correta!";

    } else {

        document.getElementById("feedback").textContent =
            "❌ Resposta incorreta!";

    }

    perguntaAtual++;

    setTimeout(mostrarPergunta, 1000);

}
