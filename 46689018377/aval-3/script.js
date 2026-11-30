// 1. Gerador de Pistas dos RollerWorld
const pistasRollerWorld = [
    "PISTA #01: 'Procure onde a música nunca para e os patins giram em círculos.'",
    "PISTA #02: 'Pergunte à Abuelita — ela sabe mais sobre Freeridge do que aparenta.'",
    "PISTA #03: 'O mapa está escondido nos registros antigos da escola de Freeridge.'",
    "PISTA #04: 'Siga o troféu perdido do time de futebol americano de 1984.'",
    "PISTA #05: 'Cuidado com os gnomos de jardim... eles estão sempre observando.'"
];

const btnPista = document.getElementById("btn-pista");
const pistaTexto = document.getElementById("pista-texto");

btnPista.addEventListener("click", () => {
    const aleatoria = pistasRollerWorld[Math.floor(Math.random() * pistasRollerWorld.length)];
    pistaTexto.textContent = aleatoria;
});

// 2. Quiz de Sobrevivência em Freeridge
const desafios = [
    {
        pergunta: "Jamal diz que encontrou uma pista sobre o dinheiro dos RollerWorld. O que você faz?",
        opcoes: [
            "Ignora, pois ele sempre inventa teorias malucas",
            "Ajuda a investigar imediatamente com mapas e lanternas",
            "Conta para toda a escola no intervalo"
        ],
        correta: 1
    },
    {
        pergunta: "Qual é o nome do grupo de gnomos que assombra Jamal?",
        opcoes: [
            "Os Guardiões de Freeridge",
            "Os Gnomos do Jardim",
            "Chivo e sua gangue de gnomos"
        ],
        correta: 2
    },
    {
        pergunta: "Quem sempre organiza os planos e listas detalhadas para o grupo?",
        opcoes: [
            "Ruby",
            "Spooky",
            "Jasmine"
        ],
        correta: 0
    },
    {
        pergunta: "Qual é a regra número um do quarteto em Freeridge?",
        opcoes: [
            "Nunca ir a festas",
            "Sempre proteger uns aos outros, aconteça o que acontecer",
            "Ficar longe da casa da Abuelita"
        ],
        correta: 1
    }
];

let indiceAtual = 0;
let acertos = 0;

const perguntaEl = document.getElementById("pergunta-atual");
const opcoesEl = document.getElementById("opcoes-lista");
const feedbackEl = document.getElementById("resultado-feedback");
const btnAvancar = document.getElementById("btn-avancar");

function exibirDesafio() {
    feedbackEl.textContent = "";
    btnAvancar.style.display = "none";
    opcoesEl.innerHTML = "";

    const atual = desafios[indiceAtual];
    perguntaEl.textContent = atual.pergunta;

    atual.opcoes.forEach((textoOpcao, i) => {
        const botao = document.createElement("button");
        botao.textContent = textoOpcao;
        botao.classList.add("opcao-btn");
        botao.addEventListener("click", () => checarResposta(i, botao));
        opcoesEl.appendChild(botao);
    });
}

function checarResposta(escolhida, botaoClicado) {
    const botoes = document.querySelectorAll(".opcao-btn");
    const certa = desafios[indiceAtual].correta;

    botoes.forEach(b => b.disabled = true);

    if (escolhida === certa) {
        botaoClicado.classList.add("certa");
        feedbackEl.textContent = "Mandou bem! Você já faz parte do bando! 🔥";
        feedbackEl.style.color = "#06d6a0";
        acertos++;
    } else {
        botaoClicado.classList.add("errada");
        botoes[certa].classList.add("certa");
        feedbackEl.textContent = "Vacilou! Em Freeridge é preciso ficar mais atento! 👀";
        feedbackEl.style.color = "#ff5e3a";
    }

    btnAvancar.style.display = "inline-block";
}

btnAvancar.addEventListener("click", () => {
    indiceAtual++;
    if (indiceAtual < desafios.length) {
        exibirDesafio();
    } else {
        finalizarQuiz();
    }
});

function finalizarQuiz() {
    perguntaEl.textContent = `Fim do Desafio! Pontuação: ${acertos} de ${desafios.length}`;
    opcoesEl.innerHTML = "";
    feedbackEl.textContent = acertos === desafios.length
        ? "Lenda de Freeridge! Você achou o dinheiro dos RollerWorld! 💵🏆"
        : "Você sobreviveu, mas Jamal ainda precisa te treinar mais um pouco!";
    feedbackEl.style.color = "#ffbe0b";

    btnAvancar.textContent = "Tentar Novamente";
    btnAvancar.onclick = () => location.reload();
}

// Inicializa o desafio
exibirDesafio();