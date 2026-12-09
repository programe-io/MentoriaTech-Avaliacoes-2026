
/* =================================
   MENU PARA CELULARES
================================= */

const menuToggle = document.getElementById("menuToggle");
const menu = document.getElementById("menu");

menuToggle.addEventListener("click", function() {

    menu.classList.toggle("aberto");

    const aberto = menu.classList.contains("aberto");

    menuToggle.textContent = aberto ? "✕" : "☰";
    menuToggle.setAttribute("aria-expanded", aberto);

    menuToggle.setAttribute(
        "aria-label",
        aberto ? "Fechar menu" : "Abrir menu"
    );

});

// Fechar menu depois de clicar em um link

document.querySelectorAll(".menu a").forEach(function(link) {

    link.addEventListener("click", function() {

        menu.classList.remove("aberto");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");

    });

});


/* =================================
   TEMA CLARO E ESCURO
================================= */

const botaoTema = document.getElementById("botaoTema");

// Recuperar tema salvo

const temaSalvo = localStorage.getItem("tema");

if (temaSalvo === "escuro") {

    document.body.classList.add("escuro");
    botaoTema.textContent = "☀️";

}

botaoTema.addEventListener("click", function() {

    document.body.classList.toggle("escuro");

    if (document.body.classList.contains("escuro")) {

        botaoTema.textContent = "☀️";

        localStorage.setItem("tema", "escuro");

    } else {

        botaoTema.textContent = "🌙";

        localStorage.setItem("tema", "claro");

    }

});


/* =================================
   BOTÃO VOLTAR AO TOPO
================================= */

const voltarTopo = document.getElementById("voltarTopo");

window.addEventListener("scroll", function() {

    if (window.scrollY > 400) {

        voltarTopo.classList.add("visivel");

    } else {

        voltarTopo.classList.remove("visivel");

    }

});

voltarTopo.addEventListener("click", function() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


/* =================================
   QUIZ DO VOLEIBOL
================================= */

// Perguntas e respostas

const perguntas = [

    {
        pergunta: "Em que ano o voleibol foi criado?",
        alternativas: [
            "1890",
            "1895",
            "1900",
            "1910"
        ],
        correta: 1
    },

    {
        pergunta: "Quem foi o criador do voleibol?",
        alternativas: [
            "James Naismith",
            "Pelé",
            "William George Morgan",
            "Alfred Nobel"
        ],
        correta: 2
    },

    {
        pergunta: "Qual era o primeiro nome do voleibol?",
        alternativas: [
            "Mintonette",
            "Basketball",
            "Handball",
            "Football"
        ],
        correta: 0
    },

    {
        pergunta: "Quantos jogadores de cada equipe ficam em quadra no vôlei tradicional?",
        alternativas: [
            "4 jogadores",
            "5 jogadores",
            "6 jogadores",
            "7 jogadores"
        ],
        correta: 2
    },

    {
        pergunta: "Em que ano o voleibol entrou nos Jogos Olímpicos?",
        alternativas: [
            "1948",
            "1956",
            "1964",
            "1980"
        ],
        correta: 2
    },

    {
        pergunta: "Quantos jogadores formam uma equipe de vôlei de praia em quadra?",
        alternativas: [
            "2 jogadores",
            "3 jogadores",
            "4 jogadores",
            "6 jogadores"
        ],
        correta: 0
    }

];


// Elementos do quiz

const perguntaElemento = document.getElementById("pergunta");

const alternativasElemento = document.getElementById("alternativas");

const feedbackElemento = document.getElementById("feedback");

const progressoElemento = document.getElementById("progresso");

const pontuacaoElemento = document.getElementById("pontuacao");

const barraProgresso = document.getElementById("barraProgresso");

const proximaPergunta = document.getElementById("proximaPergunta");

const resultadoFinal = document.getElementById("resultadoFinal");


// Variáveis do jogo

let perguntaAtual = 0;
let pontuacao = 0;
let respondida = false;


// Mostrar pergunta

function mostrarPergunta() {

    respondida = false;

    const pergunta = perguntas[perguntaAtual];

    perguntaElemento.textContent = pergunta.pergunta;

    alternativasElemento.innerHTML = "";

    feedbackElemento.textContent = "";

    resultadoFinal.innerHTML = "";

    proximaPergunta.disabled = true;

    proximaPergunta.textContent = "Próxima pergunta";

    progressoElemento.textContent =
        `Pergunta ${perguntaAtual + 1} de ${perguntas.length}`;

    pontuacaoElemento.textContent =
        `Pontos: ${pontuacao}`;

    barraProgresso.style.width =
        `${(perguntaAtual / perguntas.length) * 100}%`;


    // Criar botões das alternativas

    pergunta.alternativas.forEach(function(alternativa, indice) {

        const botao = document.createElement("button");

        botao.textContent = alternativa;

        botao.addEventListener("click", function() {

            verificarResposta(indice, botao);

        });

        alternativasElemento.appendChild(botao);

    });

}


// Verificar resposta

function verificarResposta(resposta, botaoSelecionado) {

    if (respondida) {
        return;
    }

    respondida = true;

    const pergunta = perguntas[perguntaAtual];

    const botoes = alternativasElemento.querySelectorAll("button");

    botoes.forEach(function(botao, indice) {

        botao.disabled = true;

        if (indice === pergunta.correta) {

            botao.classList.add("correta");

        }

    });


    // Resposta correta

    if (resposta === pergunta.correta) {

        pontuacao++;

        feedbackElemento.textContent =
            "Parabéns! Você acertou! 🏆";

        feedbackElemento.style.color = "#28a45b";

    }

    // Resposta incorreta

    else {

        botaoSelecionado.classList.add("errada");

        feedbackElemento.textContent =
            "Resposta incorreta! Tente novamente na próxima. ❌";

        feedbackElemento.style.color = "#dc4545";

    }


    pontuacaoElemento.textContent =
        `Pontos: ${pontuacao}`;

    barraProgresso.style.width =
        `${((perguntaAtual + 1) / perguntas.length) * 100}%`;

    proximaPergunta.disabled = false;

    // Última pergunta

    if (perguntaAtual === perguntas.length - 1) {

        proximaPergunta.textContent = "Ver resultado";

    }

}


// Avançar pergunta

proximaPergunta.addEventListener("click", function() {

    if (!respondida) {
        return;
    }

    perguntaAtual++;

    if (perguntaAtual < perguntas.length) {

        mostrarPergunta();

    } else {

        mostrarResultado();

    }

});


// Mostrar resultado final

function mostrarResultado() {

    perguntaElemento.textContent = "Quiz finalizado!";

    alternativasElemento.innerHTML = "";

    feedbackElemento.textContent = "";

    proximaPergunta.style.display = "none";

    progressoElemento.textContent = "Concluído";

    barraProgresso.style.width = "100%";


    let mensagem;

    if (pontuacao === 6) {

        mensagem = "Excelente! Você é um verdadeiro especialista em vôlei! 🏆";

    } else if (pontuacao >= 4) {

        mensagem = "Muito bem! Você conhece bastante sobre voleibol! 👏";

    } else if (pontuacao >= 2) {

        mensagem = "Bom trabalho! Continue estudando a história do vôlei! 📚";

    } else {

        mensagem = "Continue aprendendo! Você pode tentar novamente! 💪";

    }


    resultadoFinal.innerHTML = `
        <h2>Você acertou ${pontuacao} de ${perguntas.length} perguntas!</h2>
        <p>${mensagem}</p>
        <button class="botao principal" id="reiniciarQuiz">
            Refazer quiz
        </button>
    `;


    // Reiniciar o quiz

    document.getElementById("reiniciarQuiz").addEventListener("click", function() {

        perguntaAtual = 0;
        pontuacao = 0;

        proximaPergunta.style.display = "inline-block";

        mostrarPergunta();

    });

}


// Iniciar o quiz

mostrarPergunta();
