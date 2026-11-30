// 1. Gerador de Frases da Amizade
const frases = [
    "\"Você nunca está sozinha quando tem sua melhor amiga ao seu lado.\"",
    "\"O cabelo cresce de novo, mas uma amizade assim dura para sempre.\"",
    "\"Qualquer dia ruim melhora com um café no Wired e uma conversa com a Katie.\"",
    "\"Melhores amigas não deixam você enfrentar o ensino médio sozinha.\"",
    "\"Não importa o que aconteça, nós duas contra o mundo!\""
];

const btnFrase = document.getElementById("btn-frase");
const fraseExibida = document.getElementById("frase-exibida");

btnFrase.addEventListener("click", () => {
    const indiceAleatorio = Math.floor(Math.random() * frases.length);
    fraseExibida.textContent = frases[indiceAleatorio];
});

// 2. Quiz Interativo da Série
const perguntas = [
    {
        pergunta: "Qual é o nome da cafeteria onde as meninas sempre se encontram?",
        opcoes: ["Central Perk", "Wired", "Luke's Diner", "The Grind"],
        correta: 1
    },
    {
        pergunta: "Qual esporte Alexa ama jogar na escola?",
        opcoes: ["Vôlei", "Futebol", "Basquete", "Tênis"],
        correta: 2
    },
    {
        pergunta: "O que Katie faz para apoiar Alexa antes do tratamento?",
        opcoes: ["Pinta o cabelo de rosa", "Raspa a própria cabeça", "Muda de escola", "Escreve uma peça"],
        correta: 1
    },
    {
        pergunta: "Qual é o nome do irmão mais velho de Alexa?",
        opcoes: ["Lucas", "Jack", "Ryan", "Dylan"],
        correta: 0
    }
];

let perguntaAtual = 0;
let pontuacao = 0;

const perguntaTexto = document.getElementById("pergunta-texto");
const opcoesContainer = document.getElementById("opcoes-container");
const feedbackQuiz = document.getElementById("feedback-quiz");
const btnProxima = document.getElementById("btn-proxima");

function carregarPergunta() {
    feedbackQuiz.textContent = "";
    btnProxima.style.display = "none";
    opcoesContainer.innerHTML = "";

    const atual = perguntas[perguntaAtual];
    perguntaTexto.textContent = atual.pergunta;

    atual.opcoes.forEach((opcao, index) => {
        const botao = document.createElement("button");
        botao.textContent = opcao;
        botao.classList.add("opcao-btn");
        botao.addEventListener("click", () => verificarResposta(index, botao));
        opcoesContainer.appendChild(botao);
    });
}

function verificarResposta(indiceEscolhido, botaoClicado) {
    const botoes = document.querySelectorAll(".opcao-btn");
    const indiceCorreto = perguntas[perguntaAtual].correta;

    // Desabilita todos os botões após a escolha
    botoes.forEach(btn => btn.disabled = true);

    if (indiceEscolhido === indiceCorreto) {
        botaoClicado.classList.add("correta");
        feedbackQuiz.textContent = "Acertou! Vocês são verdadeiras melhores amigas! 🎉";
        feedbackQuiz.style.color = "#2b8a3e";
        pontuacao++;
    } else {
        botaoClicado.classList.add("errada");
        botoes[indiceCorreto].classList.add("correta");
        feedbackQuiz.textContent = "Ops! Não foi dessa vez, mas a amizade continua! 💖";
        feedbackQuiz.style.color = "#c92a2a";
    }

    btnProxima.style.display = "inline-block";
}

btnProxima.addEventListener("click", () => {
    perguntaAtual++;
    if (perguntaAtual < perguntas.length) {
        carregarPergunta();
    } else {
        mostrarResultadoFinal();
    }
});

function mostrarResultadoFinal() {
    perguntaTexto.textContent = `Quiz Finalizado! Você acertou ${pontuacao} de ${perguntas.length} perguntas!`;
    opcoesContainer.innerHTML = "";
    feedbackQuiz.textContent = pontuacao === perguntas.length 
        ? "Incrível! Você sabe tudo sobre Alexa & Katie! 🏆" 
        : "Hora de maratonar a série novamente no sofá! 🍿";
    feedbackQuiz.style.color = "#2b2d42";
    
    btnProxima.textContent = "Jogar Novamente";
    btnProxima.onclick = () => {
        perguntaAtual = 0;
        pontuacao = 0;
        btnProxima.textContent = "Próxima Pergunta";
        btnProxima.onclick = null;
        // Reatribui o evento padrão
        location.reload(); 
    };
}

// Inicia o quiz ao carregar a página
carregarPergunta();