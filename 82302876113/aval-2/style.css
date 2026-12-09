
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Quiz Interativo</title>

    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            font-family: Arial, sans-serif;
        }

        body {
            background: linear-gradient(135deg, #667eea, #764ba2);
            min-height: 100vh;
            display: flex;
            justify-content: center;
            align-items: center;
            padding: 20px;
        }

        .container {
            background: white;
            width: 100%;
            max-width: 550px;
            padding: 30px;
            border-radius: 20px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.2);
        }

        h1 {
            text-align: center;
            color: #5b45b5;
            margin-bottom: 10px;
        }

        .descricao {
            text-align: center;
            color: #666;
            margin-bottom: 25px;
        }

        .progresso {
            height: 10px;
            background: #ddd;
            border-radius: 10px;
            margin-bottom: 25px;
            overflow: hidden;
        }

        #barra {
            height: 100%;
            width: 0%;
            background: #6c5ce7;
            transition: 0.3s;
        }

        #numero {
            color: #666;
            margin-bottom: 10px;
            font-weight: bold;
        }

        #pergunta {
            font-size: 21px;
            margin-bottom: 20px;
            color: #333;
        }

        .alternativa {
            display: block;
            width: 100%;
            padding: 15px;
            margin-bottom: 12px;
            border: 2px solid #ddd;
            border-radius: 10px;
            background: white;
            cursor: pointer;
            text-align: left;
            font-size: 16px;
            transition: 0.2s;
        }

        .alternativa:hover:not(:disabled) {
            background: #eeeaff;
            border-color: #6c5ce7;
        }

        .alternativa:disabled {
            cursor: default;
            color: #333;
        }

        .correta {
            background: #d4edda;
            border-color: #28a745;
        }

        .errada {
            background: #f8d7da;
            border-color: #dc3545;
        }

        #feedback {
            margin: 15px 0;
            font-weight: bold;
            text-align: center;
        }

        .botao {
            width: 100%;
            padding: 15px;
            background: #6c5ce7;
            color: white;
            border: none;
            border-radius: 10px;
            font-size: 17px;
            cursor: pointer;
            margin-top: 15px;
        }

        .botao:hover {
            background: #5141b5;
        }

        #resultado {
            text-align: center;
            display: none;
        }

        #pontuacao {
            font-size: 35px;
            color: #6c5ce7;
            margin: 20px;
        }

        .oculto {
            display: none;
        }
    </style>
</head>

<body>

<div class="container">

    <h1>🎯 Quiz Interativo</h1>

    <p class="descricao">
        Teste seus conhecimentos gerais!
    </p>

    <div id="jogo">

        <div class="progresso">
            <div id="barra"></div>
        </div>

        <p id="numero"></p>

        <h2 id="pergunta"></h2>

        <div id="alternativas"></div>

        <p id="feedback"></p>

        <button id="proximo" class="botao oculto"
            onclick="proximaPergunta()">
            Próxima pergunta
        </button>

    </div>

    <div id="resultado">

        <h2>🏆 Quiz finalizado!</h2>

        <p>Sua pontuação foi:</p>

        <h1 id="pontuacao"></h1>

        <p id="mensagem"></p>

        <button class="botao" onclick="reiniciar()">
            Jogar novamente
        </button>

    </div>

</div>

<script>

const perguntas = [
    {
        pergunta: "Qual é o maior planeta do Sistema Solar?",
        alternativas: ["Terra", "Júpiter", "Marte", "Vênus"],
        correta: 1
    },
    {
        pergunta: "Qual é a capital do Brasil?",
        alternativas: ["São Paulo", "Rio de Janeiro", "Brasília", "Salvador"],
        correta: 2
    },
    {
        pergunta: "Quantos lados tem um hexágono?",
        alternativas: ["Cinco", "Seis", "Sete", "Oito"],
        correta: 1
    },
    {
        pergunta: "Qual é o maior oceano do planeta?",
        alternativas: ["Atlântico", "Índico", "Ártico", "Pacífico"],
        correta: 3
    },
    {
        pergunta: "Qual destes animais é um mamífero?",
        alternativas: ["Tubarão", "Golfinho", "Crocodilo", "Pinguim"],
        correta: 1
    }
];

let indiceAtual = 0;
let pontos = 0;
let respondeu = false;

const pergunta = document.getElementById("pergunta");
const alternativas = document.getElementById("alternativas");
const numero = document.getElementById("numero");
const feedback = document.getElementById("feedback");
const proximo = document.getElementById("proximo");
const barra = document.getElementById("barra");

function mostrarPergunta() {

    respondeu = false;

    const atual = perguntas[indiceAtual];

    numero.textContent =
        `Pergunta ${indiceAtual + 1} de ${perguntas.length}`;

    pergunta.textContent = atual.pergunta;

    alternativas.innerHTML = "";
    feedback.textContent = "";

    proximo.classList.add("oculto");

    barra.style.width =
        `${(indiceAtual / perguntas.length) * 100}%`;

    atual.alternativas.forEach((texto, indice) => {

        const botao = document.createElement("button");

        botao.textContent = texto;
        botao.className = "alternativa";

        botao.onclick = () => verificarResposta(indice, botao);

        alternativas.appendChild(botao);

    });
}

function verificarResposta(escolha, botaoEscolhido) {

    if (respondeu) return;

    respondeu = true;

    const correta = perguntas[indiceAtual].correta;

    const botoes = document.querySelectorAll(".alternativa");

    botoes.forEach((botao, indice) => {

        botao.disabled = true;

        if (indice === correta) {
            botao.classList.add("correta");
        }

    });

    if (escolha === correta) {

        pontos += 20;

        feedback.textContent = "🎉 Parabéns! Resposta correta!";
        feedback.style.color = "green";

    } else {

        botaoEscolhido.classList.add("errada");

        feedback.textContent = "❌ Resposta incorreta!";
        feedback.style.color = "red";

    }

    proximo.classList.remove("oculto");

    if (indiceAtual === perguntas.length - 1) {
        proximo.textContent = "Ver resultado";
    }

}

function proximaPergunta() {

    indiceAtual++;

    if (indiceAtual < perguntas.length) {

        proximo.textContent = "Próxima pergunta";
        mostrarPergunta();

    } else {

        mostrarResultado();

    }

}

function mostrarResultado() {

    document.getElementById("jogo").style.display = "none";

    document.getElementById("resultado").style.display = "block";

    barra.style.width = "100%";

    document.getElementById("pontuacao").textContent =
        pontos + " / 100 pontos";

    let mensagem = "";

    if (pontos >= 80) {
        mensagem = "🌟 Excelente! Você tem ótimos conhecimentos!";
    } else if (pontos >= 60) {
        mensagem = "👏 Muito bem! Continue estudando!";
    } else {
        mensagem = "💪 Não desista! Tente novamente!";
    }

    document.getElementById("mensagem").textContent = mensagem;

}

function reiniciar() {

    indiceAtual = 0;
    pontos = 0;
    respondeu = false;

    document.getElementById("jogo").style.display = "block";

    document.getElementById("resultado").style.display = "none";

    mostrarPergunta();

}

mostrarPergunta();

</script>

</body>
</html>
