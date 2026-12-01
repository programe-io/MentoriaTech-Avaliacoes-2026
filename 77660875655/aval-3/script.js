
/* INFORMAÇÕES DOS DESTINOS */

const destinos = {

    "Veneza": "Veneza fica no nordeste da Itália e é famosa por seus canais e passeios de gôndola.",

    "Roma": "Roma é a capital da Itália. Um de seus pontos turísticos mais famosos é o Coliseu, um antigo anfiteatro romano.",

    "Costa Amalfitana": "A Costa Amalfitana fica no sul da Itália e encanta visitantes com suas praias e vilas coloridas.",

    "Paris": "Paris é a capital da França. A cidade abriga a famosa Torre Eiffel e o Museu do Louvre.",

    "Nice": "Nice fica na Riviera Francesa e é conhecida pelo litoral mediterrâneo e pela Promenade des Anglais.",

    "Vale do Loire": "O Vale do Loire é uma região francesa conhecida por seus castelos históricos e jardins."
};


/* BOTÃO CONHECER */

function conhecer(nome) {

    document.getElementById("modalTitulo").innerText =
        "📍 " + nome;

    document.getElementById("modalTexto").innerText =
        destinos[nome];

    document.getElementById("modal").style.display = "flex";
}


/* FECHAR JANELA */

function fecharModal() {

    document.getElementById("modal").style.display = "none";

}


/* FECHAR CLICANDO FORA */

document.getElementById("modal").addEventListener("click", function(event) {

    if (event.target === this) {
        fecharModal();
    }

});


/* SISTEMA DE FAVORITOS */

let favoritos = [];


function favoritar(nome, botao) {

    if (favoritos.includes(nome)) {

        favoritos = favoritos.filter(item => item !== nome);

        botao.innerText = "♡ Favoritar";

    } else {

        favoritos.push(nome);

        botao.innerText = "♥ Favoritado";

    }

    atualizarFavoritos();

}


function atualizarFavoritos() {

    const lista = document.getElementById("listaFavoritos");

    lista.innerHTML = "";

    if (favoritos.length === 0) {

        lista.innerHTML = "<li>Nenhum destino favoritado ainda.</li>";

        return;

    }

    favoritos.forEach(function(nome) {

        const item = document.createElement("li");

        item.innerText = "❤️ " + nome;

        lista.appendChild(item);

    });

}


/* CURIOSIDADES ALEATÓRIAS */

const curiosidades = [

    "🇮🇹 A Itália é o país onde surgiu a pizza moderna, em Nápoles.",

    "🇫🇷 A Torre Eiffel foi inaugurada em 1889.",

    "🇮🇹 A cidade de Veneza é construída sobre um conjunto de ilhas.",

    "🇫🇷 O Museu do Louvre é um dos museus mais famosos do mundo.",

    "🇮🇹 A Itália tem o formato que lembra uma bota.",

    "🇫🇷 A França é conhecida mundialmente por sua gastronomia."

];


function novaCuriosidade() {

    const numero = Math.floor(Math.random() * curiosidades.length);

    document.getElementById("textoCuriosidade").innerText =
        curiosidades[numero];

}


/* MODO ESCURO */

const temaBtn = document.getElementById("temaBtn");

temaBtn.addEventListener("click", function() {

    document.body.classList.toggle("escuro");

    if (document.body.classList.contains("escuro")) {

        temaBtn.innerText = "☀️";

    } else {

        temaBtn.innerText = "🌙";

    }

});


/* QUIZ INTERATIVO */

const perguntas = [

    {
        pergunta: "Em qual país fica a Torre Eiffel?",
        opcoes: ["Itália", "França", "Espanha"],
        resposta: "França"
    },

    {
        pergunta: "Qual é a capital da Itália?",
        opcoes: ["Roma", "Paris", "Lisboa"],
        resposta: "Roma"
    },

    {
        pergunta: "Qual comida é tradicionalmente associada à Itália?",
        opcoes: ["Pizza", "Sushi", "Tacos"],
        resposta: "Pizza"
    },

    {
        pergunta: "Em qual país fica o Museu do Louvre?",
        opcoes: ["Alemanha", "França", "Itália"],
        resposta: "França"
    },

    {
        pergunta: "Qual cidade italiana é famosa por seus canais?",
        opcoes: ["Veneza", "Nice", "Paris"],
        resposta: "Veneza"
    }

];


let perguntaAtual = 0;
let pontos = 0;
let respondeu = false;


function carregarPergunta() {

    const atual = perguntas[perguntaAtual];

    document.getElementById("pergunta").innerText =
        atual.pergunta;

    const opcoes = document.querySelector(".opcoes");

    opcoes.innerHTML = "";

    atual.opcoes.forEach(function(opcao) {

        const botao = document.createElement("button");

        botao.innerText = opcao;

        botao.onclick = function() {

            responder(opcao);

        };

        opcoes.appendChild(botao);

    });

    document.getElementById("resultado").innerText = "";

    document.getElementById("pontuacao").innerText =
        "Pontuação: " + pontos;

    respondeu = false;

}


function responder(resposta) {

    if (respondeu) return;

    respondeu = true;

    const correta = perguntas[perguntaAtual].resposta;

    if (resposta === correta) {

        pontos++;

        document.getElementById("resultado").innerText =
            "🎉 Parabéns! Você acertou!";

    } else {

        document.getElementById("resultado").innerText =
            "❌ Resposta incorreta! A resposta era " + correta + ".";

    }

    document.getElementById("pontuacao").innerText =
        "Pontuação: " + pontos;

}


function proximaPergunta() {

    if (!respondeu) {

        document.getElementById("resultado").innerText =
            "Escolha uma resposta primeiro!";

        return;

    }

    perguntaAtual++;

    if (perguntaAtual >= perguntas.length) {

        document.getElementById("pergunta").innerText =
            "🏆 Você terminou o quiz!";

        document.querySelector(".opcoes").innerHTML = "";

        document.getElementById("resultado").innerText =
            "Você acertou " + pontos + " de " + perguntas.length + " perguntas!";

        document.getElementById("proxima").innerText =
            "Jogar novamente";

        document.getElementById("proxima").onclick = reiniciarQuiz;

        return;

    }

    carregarPergunta();

}


/* REINICIAR QUIZ */

function reiniciarQuiz() {

    perguntaAtual = 0;

    pontos = 0;

    document.getElementById("proxima").innerText =
        "Próxima pergunta";

    document.getElementById("proxima").onclick =
        proximaPergunta;

    carregarPergunta();

}


/* INICIAR QUIZ */

carregarPergunta();
