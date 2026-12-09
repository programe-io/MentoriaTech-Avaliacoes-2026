
// =================================
// 1. MODO CLARO E ESCURO
// =================================

function alternarTema() {

    document.body.classList.toggle('escuro');

    const botao = document.getElementById('tema');

    if (document.body.classList.contains('escuro')) {
        botao.textContent = '☀️';
    } else {
        botao.textContent = '🌙';
    }
}


// =================================
// 2. FILTRO DE CULTURAS
// =================================

function filtrarCulturas() {

    const pesquisa = document
        .getElementById('pesquisa')
        .value.toLowerCase();

    const cards = document.querySelectorAll('.card');

    let encontrados = 0;

    cards.forEach(card => {

        const nome = card.dataset.nome;

        if (nome.includes(pesquisa)) {
            card.style.display = 'block';
            encontrados++;
        } else {
            card.style.display = 'none';
        }

    });

    document.getElementById('semResultado').hidden =
        encontrados > 0;

}


// =================================
// 3. CURIOSIDADES CULTURAIS
// =================================

const curiosidades = [

    "O samba de roda do Recôncavo Baiano é reconhecido como Patrimônio Cultural Imaterial da Humanidade.",

    "A capoeira reúne elementos de luta, dança, música e expressão cultural.",

    "O frevo é uma manifestação cultural tradicional de Pernambuco.",

    "O Círio de Nazaré, em Belém, é uma das maiores manifestações religiosas e culturais do Brasil.",

    "O maracatu é uma manifestação cultural afro-brasileira muito ligada à história de Pernambuco.",

    "O Bumba Meu Boi é uma manifestação cultural brasileira com diferentes tradições regionais."

];

let ultimaCuriosidade = -1;

function novaCuriosidade() {

    let indice;

    do {
        indice = Math.floor(Math.random() * curiosidades.length);
    } while (
        indice === ultimaCuriosidade &&
        curiosidades.length > 1
    );

    ultimaCuriosidade = indice;

    document.getElementById('textoCuriosidade').textContent =
        curiosidades[indice];

}


// =================================
// 4. QUIZ CULTURAL
// =================================

const perguntas = [

    {
        pergunta: "Qual manifestação cultural é muito tradicional em Pernambuco?",
        opcoes: ["Frevo", "Tango", "Flamenco", "Ballet"],
        resposta: "Frevo"
    },

    {
        pergunta: "Qual ritmo musical está muito ligado à cultura brasileira?",
        opcoes: ["Samba", "Reggae", "Country", "Jazz"],
        resposta: "Samba"
    },

    {
        pergunta: "Qual destas manifestações reúne luta, dança e música?",
        opcoes: ["Capoeira", "Valsa", "Ópera", "Bolero"],
        resposta: "Capoeira"
    },

    {
        pergunta: "O Carnaval brasileiro é conhecido principalmente por:",
        opcoes: [
            "Desfiles e manifestações populares",
            "Competições de inverno",
            "Festas exclusivamente religiosas",
            "Corridas de cavalos"
        ],
        resposta: "Desfiles e manifestações populares"
    },

    {
        pergunta: "Qual destes elementos faz parte da cultura popular?",
        opcoes: [
            "Lendas e tradições",
            "Apenas máquinas",
            "Somente computadores",
            "Apenas cálculos"
        ],
        resposta: "Lendas e tradições"
    }

];

let perguntaAtual = 0;
let pontos = 0;
let respondida = false;

function carregarPergunta() {

    const atual = perguntas[perguntaAtual];

    document.getElementById('pergunta').textContent =
        atual.pergunta;

    document.getElementById('resultado').textContent = '';

    document.getElementById('proxima').hidden = true;

    const opcoes = document.getElementById('opcoes');

    opcoes.innerHTML = '';

    respondida = false;

    atual.opcoes.forEach(opcao => {

        const botao = document.createElement('button');

        botao.textContent = opcao;

        botao.className = 'opcao';

        botao.onclick = () => verificarResposta(botao, opcao);

        opcoes.appendChild(botao);

    });

}

function verificarResposta(botao, resposta) {

    if (respondida) return;

    respondida = true;

    const correta = perguntas[perguntaAtual].resposta;

    const botoes = document.querySelectorAll('.opcao');

    botoes.forEach(item => {

        item.disabled = true;

        if (item.textContent === correta) {
            item.classList.add('correta');
        }

    });

    if (resposta === correta) {

        pontos++;

        document.getElementById('resultado').textContent =
            '🎉 Parabéns! Você acertou!';

    } else {

        botao.classList.add('errada');

        document.getElementById('resultado').textContent =
            '😕 Não foi dessa vez! A resposta correta é: ' + correta;

    }

    document.getElementById('pontuacao').textContent =
        'Pontuação: ' + pontos + ' de ' + perguntas.length;

    document.getElementById('proxima').hidden = false;

    if (perguntaAtual === perguntas.length - 1) {

        document.getElementById('proxima').textContent =
            'Ver resultado';

    }

}

function proximaPergunta() {

    if (!respondida) return;

    perguntaAtual++;

    if (perguntaAtual < perguntas.length) {

        carregarPergunta();

    } else {

        mostrarResultado();

    }

}

function mostrarResultado() {

    document.getElementById('pergunta').textContent =
        '🏆 Quiz finalizado!';

    document.getElementById('opcoes').innerHTML = '';

    document.getElementById('resultado').textContent =
        'Você acertou ' + pontos + ' de ' +
        perguntas.length + ' perguntas!';

    document.getElementById('proxima').textContent =
        'Jogar novamente';

    document.getElementById('proxima').onclick =
        reiniciarQuiz;

}

function reiniciarQuiz() {

    perguntaAtual = 0;
    pontos = 0;

    document.getElementById('pontuacao').textContent =
        'Pontuação: 0';

    document.getElementById('proxima').onclick =
        proximaPergunta;

    carregarPergunta();

}


// INICIAR O QUIZ

carregarPergunta();
