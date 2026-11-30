
const jogos = [
    {
        id: 1,
        nome: "Jogo da Cobrinha",
        categoria: "Clássico",
        descricao: "Controle a cobrinha e consiga a maior pontuação!",
        imagem: "https://images.unsplash.com/photo-1614294149010-950b698f72c0?w=500",
        tipo: "snake"
    },
    {
        id: 2,
        nome: "Quiz Gamer",
        categoria: "Estratégia",
        descricao: "Teste seus conhecimentos sobre o mundo dos games.",
        imagem: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=500",
        tipo: "quiz"
    },
    {
        id: 3,
        nome: "Desafio de Cliques",
        categoria: "Ação",
        descricao: "Teste sua velocidade e faça muitos pontos!",
        imagem: "https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=500",
        tipo: "click"
    },
    {
        id: 4,
        nome: "Mundo da Aventura",
        categoria: "Aventura",
        descricao: "Explore um universo cheio de desafios.",
        imagem: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=500",
        tipo: "info"
    },
    {
        id: 5,
        nome: "Corrida Radical",
        categoria: "Ação",
        descricao: "Prepare-se para acelerar e vencer!",
        imagem: "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?w=500",
        tipo: "info"
    },
    {
        id: 6,
        nome: "Batalha Espacial",
        categoria: "Ação",
        descricao: "Descubra os mistérios do espaço.",
        imagem: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=500",
        tipo: "info"
    },
    {
        id: 7,
        nome: "Mundo dos Pixels",
        categoria: "Clássico",
        descricao: "Entre no universo dos jogos retrô.",
        imagem: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=500",
        tipo: "info"
    },
    {
        id: 8,
        nome: "Reino da Estratégia",
        categoria: "Estratégia",
        descricao: "Use sua inteligência para vencer.",
        imagem: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=500",
        tipo: "info"
    }
];

let intervalo = null;
let direcao = "direita";
let proximaDirecao = "direita";
let cobrinha = [];
let comida = {};
let pontuacao = 0;
let jogoAtivo = false;
let perguntas = [];
let perguntaAtual = 0;
let pontosQuiz = 0;
let pontosClique = 0;
let tempoClique = 10;
let timerClique = null;

const preco = valor => valor;

// Mostrar jogos
function mostrarJogos(lista) {
    const container = document.getElementById("lista-jogos");

    container.innerHTML = "";

    if (lista.length === 0) {
        container.innerHTML =
            '<p class="empty">Nenhum jogo encontrado.</p>';
        return;
    }

    lista.forEach(jogo => {
        container.innerHTML += `
            <div class="game-card">
                <img src="${jogo.imagem}"
                     alt="${jogo.nome}"
                     loading="lazy">

                <div class="game-info">
                    <small>${jogo.categoria}</small>
                    <h3>${jogo.nome}</h3>
                    <p>${jogo.descricao}</p>

                    <button class="play-button"
                        onclick="abrirJogo(${jogo.id})">
                        ▶ JOGAR AGORA
                    </button>
                </div>
            </div>
        `;
    });
}

// Pesquisa e categorias
function filtrarJogos() {
    const pesquisa = document
        .getElementById("pesquisa")
        .value.toLowerCase();

    const categoria = document
        .getElementById("categoria")
        .value;

    const resultado = jogos.filter(jogo => {
        const nomeCombina = jogo.nome
            .toLowerCase()
            .includes(pesquisa);

        const categoriaCombina =
            categoria === "Todos" ||
            jogo.categoria === categoria;

        return nomeCombina && categoriaCombina;
    });

    mostrarJogos(resultado);
}

// Abrir jogo
function abrirJogo(id) {
    const jogo = jogos.find(item => item.id === id);

    pararJogos();

    document.getElementById("titulo-jogo").textContent =
        jogo.nome;

    const modal = document.getElementById("modal");
    const area = document.getElementById("area-jogo");

    modal.classList.add("active");
    area.innerHTML = "";

    if (jogo.tipo === "snake") {
        iniciarCobrinha();
    } else if (jogo.tipo === "quiz") {
        iniciarQuiz();
    } else if (jogo.tipo === "click") {
        iniciarDesafioCliques();
    } else {
        area.innerHTML = `
            <h3>🚀 Em breve!</h3>
            <p style="margin:20px">
                Este jogo está sendo preparado.
                Volte em breve para novas aventuras!
            </p>
            <button onclick="fecharJogo()">Voltar aos jogos</button>
        `;
    }
}

// Fechar janela
function fecharJogo() {
    pararJogos();

    document.getElementById("modal")
        .classList.remove("active");
}

// Parar todos os jogos e temporizadores
function pararJogos() {
    clearInterval(intervalo);
    clearInterval(timerClique);

    intervalo = null;
    timerClique = null;
    jogoAtivo = false;
}

// ===================================
// JOGO 1: COBRINHA
// ===================================

function iniciarCobrinha() {
    const area = document.getElementById("area-jogo");

    area.innerHTML = `
        <p>Pontos: <strong id="pontos">0</strong></p>

        <canvas id="snakeCanvas" width="400" height="400"></canvas>

        <p>Use as setas do teclado para movimentar.</p>

        <div class="controles">
            <button onclick="mudarDirecao('cima')">⬆️</button>
            <br>
            <button onclick="mudarDirecao('esquerda')">⬅️</button>
            <button onclick="mudarDirecao('baixo')">⬇️</button>
            <button onclick="mudarDirecao('direita')">➡️</button>
        </div>

        <button onclick="iniciarCobrinha()">Reiniciar jogo</button>
    `;

    const canvas = document.getElementById("snakeCanvas");
    const ctx = canvas.getContext("2d");

    cobrinha = [
        { x: 200, y: 200 },
        { x: 180, y: 200 },
        { x: 160, y: 200 }
    ];

    direcao = "direita";
    proximaDirecao = "direita";
    pontuacao = 0;
    jogoAtivo = true;

    gerarComida();

    function desenhar() {
        ctx.fillStyle = "#080b13";
        ctx.fillRect(0, 0, 400, 400);

        // Desenhar comida
        ctx.fillStyle = "#ff4f80";
        ctx.fillRect(comida.x, comida.y, 18, 18);

        // Desenhar cobrinha
        cobrinha.forEach((parte, index) => {
            ctx.fillStyle = index === 0 ? "#b47bff" : "#7142c5";
            ctx.fillRect(parte.x, parte.y, 18, 18);
        });

        if (!jogoAtivo) return;

        const cabeca = { ...cobrinha[0] };

        direcao = proximaDirecao;

        if (direcao === "direita") cabeca.x += 20;
        if (direcao === "esquerda") cabeca.x -= 20;
        if (direcao === "cima") cabeca.y -= 20;
        if (direcao === "baixo") cabeca.y += 20;

        // Verificar paredes
        if (
            cabeca.x < 0 ||
            cabeca.x >= 400 ||
            cabeca.y < 0 ||
            cabeca.y >= 400
        ) {
            fimCobrinha();
            return;
        }

        const comeu = cabeca.x === comida.x &&
                      cabeca.y === comida.y;

        const corpo = comeu
            ? cobrinha
            : cobrinha.slice(0, -1);

        // Verificar colisão com o próprio corpo
        if (corpo.some(parte =>
            parte.x === cabeca.x &&
            parte.y === cabeca.y
        )) {
            fimCobrinha();
            return;
        }

        cobrinha.unshift(cabeca);

        if (comeu) {
            pontuacao++;
            document.getElementById("pontos").textContent =
                pontuacao;

            gerarComida();
        } else {
            cobrinha.pop();
        }
    }

    function atualizar() {
        desenhar();
    }

    function loop() {
        if (!jogoAtivo) return;
        atualizar();
    }

    desenhar();

    intervalo = setInterval(loop, 120);
}

function gerarComida() {
    do {
        comida = {
            x: Math.floor(Math.random() * 20) * 20,
            y: Math.floor(Math.random() * 20) * 20
        };
    } while (
        cobrinha.some(parte =>
            parte.x === comida.x &&
            parte.y === comida.y
        )
    );
}

function mudarDirecao(nova) {
    const opostas = {
        direita: "esquerda",
        esquerda: "direita",
        cima: "baixo",
        baixo: "cima"
    };

    if (opostas[direcao] !== nova) {
        proximaDirecao = nova;
    }
}

function fimCobrinha() {
    jogoAtivo = false;
    clearInterval(intervalo);

    alert("Fim de jogo! Sua pontuação foi: " + pontuacao);
}

document.addEventListener("keydown", function(event) {
    const teclas = {
        ArrowUp: "cima",
        ArrowDown: "baixo",
        ArrowLeft: "esquerda",
        ArrowRight: "direita"
    };

    if (teclas[event.key] && jogoAtivo) {
        event.preventDefault();
        mudarDirecao(teclas[event.key]);
    }
});

// ===================================
// JOGO 2: QUIZ GAMER
// ===================================

function iniciarQuiz() {
    perguntas = [
        {
            pergunta: "Qual empresa criou o Mario?",
            opcoes: ["Sony", "Nintendo", "Microsoft"],
            resposta: 1
        },
        {
            pergunta: "Qual destes é um jogo de construção?",
            opcoes: ["Minecraft", "FIFA", "Tetris"],
            resposta: 0
        },
        {
            pergunta: "Qual personagem é conhecido como ouriço azul?",
            opcoes: ["Mario", "Sonic", "Luigi"],
            resposta: 1
        },
        {
            pergunta: "Qual destes é um console da Sony?",
            opcoes: ["Xbox", "Nintendo Switch", "PlayStation"],
            resposta: 2
        },
        {
            pergunta: "Qual jogo é conhecido por suas batalhas reais?",
            opcoes: ["Fortnite", "The Sims", "Pac-Man"],
            resposta: 0
        }
    ];

    perguntaAtual = 0;
    pontosQuiz = 0;

    mostrarPergunta();
}

function mostrarPergunta() {
    const area = document.getElementById("area-jogo");

    if (perguntaAtual >= perguntas.length) {
        area.innerHTML = `
            <h2>🏆 Quiz finalizado!</h2>
            <p>Você acertou ${pontosQuiz} de ${perguntas.length} perguntas.</p>
            <button onclick="iniciarQuiz()">Jogar novamente</button>
        `;
        return;
    }

    const pergunta = perguntas[perguntaAtual];

    area.innerHTML = `
        <p>Pergunta ${perguntaAtual + 1} de ${perguntas.length}</p>

        <h3 style="margin:25px 0">${pergunta.pergunta}</h3>

        ${pergunta.opcoes.map((opcao, index) => `
            <button onclick="responderQuiz(${index})">
                ${opcao}
            </button>
        `).join("")}
    `;
}

function responderQuiz(escolha) {
    if (escolha === perguntas[perguntaAtual].resposta) {
        pontosQuiz++;
        alert("Resposta correta! 🎉");
    } else {
        alert("Resposta incorreta!");
    }

    perguntaAtual++;
    mostrarPergunta();
}

// ===================================
// JOGO 3: DESAFIO DE CLIQUES
// ===================================

function iniciarDesafioCliques() {
    pontosClique = 0;
    tempoClique = 10;

    const area = document.getElementById("area-jogo");

    area.innerHTML = `
        <h3>⚡ Teste sua velocidade!</h3>

        <p style="margin:15px">
            Clique no botão o máximo de vezes possível.
        </p>

        <h2 id="tempo">10</h2>
        <p>Tempo restante</p>

        <h2 id="pontosClique">0</h2>
        <p>Pontuação</p>

        <button id="botaoClique"
            onclick="contarClique()">
            CLIQUE AQUI!
        </button>

        <p id="resultadoClique"></p>
    `;

    document.getElementById("botaoClique").disabled = false;

    timerClique = setInterval(() => {
        tempoClique--;

        document.getElementById("tempo").textContent =
            tempoClique;

        if (tempoClique <= 0) {
            clearInterval(timerClique);
            timerClique = null;

            document.getElementById("botaoClique").disabled = true;

            document.getElementById("resultadoClique").textContent =
                "🏆 Você fez " + pontosClique + " pontos!";
        }
    }, 1000);
}

function contarClique() {
    if (tempoClique <= 0) return;

    pontosClique++;

    document.getElementById("pontosClique").textContent =
        pontosClique;
}

// Inicialização
mostrarJogos(jogos);
