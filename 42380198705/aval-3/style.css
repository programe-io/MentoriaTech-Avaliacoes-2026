
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Meu Quiz</title>

<style>
body {
    font-family: Arial, sans-serif;
    background: #eaf2f8;
    text-align: center;
    padding: 30px;
}

.container {
    background: white;
    max-width: 500px;
    margin: auto;
    padding: 25px;
    border-radius: 15px;
    box-shadow: 0 4px 12px #aaa;
}

h1 {
    color: #1565c0;
}

button {
    display: block;
    width: 100%;
    padding: 12px;
    margin: 10px 0;
    border: none;
    border-radius: 8px;
    background: #1565c0;
    color: white;
    font-size: 16px;
    cursor: pointer;
}

button:hover {
    background: #0d47a1;
}

#resultado {
    font-size: 20px;
    font-weight: bold;
}
</style>
</head>

<body>

<div class="container">
    <h1>🎮 Quiz de Conhecimentos Gerais</h1>

    <h3 id="pergunta"></h3>

    <div id="opcoes"></div>

    <p id="resultado"></p>
    <p id="pontuacao"></p>

    <button id="reiniciar" onclick="reiniciar()" hidden>
        Jogar novamente
    </button>
</div>

<script>
const perguntas = [
{
    pergunta: "Qual é a capital do Brasil?",
    opcoes: ["São Paulo", "Brasília", "Rio de Janeiro", "Salvador"],
    resposta: "Brasília"
},
{
    pergunta: "Quanto é 8 x 7?",
    opcoes: ["54", "48", "56", "64"],
    resposta: "56"
},
{
    pergunta: "Qual é o Planeta Vermelho?",
    opcoes: ["Marte", "Vênus", "Saturno", "Netuno"],
    resposta: "Marte"
},
{
    pergunta: "A água congela a 0 °C sob pressão padrão?",
    opcoes: ["Verdadeiro", "Falso"],
    resposta: "Verdadeiro"
},
{
    pergunta: "Qual linguagem estrutura páginas da internet?",
    opcoes: ["CSS", "JavaScript", "HTML", "Python"],
    resposta: "HTML"
}
];

let indice = 0;
let pontos = 0;

function mostrarPergunta() {
    document.getElementById("pergunta").textContent =
        perguntas[indice].pergunta;

    const opcoes = document.getElementById("opcoes");
    opcoes.innerHTML = "";

    perguntas[indice].opcoes.forEach(opcao => {
        const botao = document.createElement("button");
        botao.textContent = opcao;
        botao.onclick = () => verificarResposta(opcao);
        opcoes.appendChild(botao);
    });

    document.getElementById("resultado").textContent = "";
    document.getElementById("pontuacao").textContent =
        "Pergunta " + (indice + 1) + " de " + perguntas.length;
}

function verificarResposta(escolha) {
    if (escolha === perguntas[indice].resposta) {
        pontos++;
    }

    indice++;

    if (indice < perguntas.length) {
        mostrarPergunta();
    } else {
        finalizarQuiz();
    }
}

function finalizarQuiz() {
    document.getElementById("pergunta").textContent =
        "Quiz finalizado! 🎉";

    document.getElementById("opcoes").innerHTML = "";

    document.getElementById("resultado").textContent =
        "Você acertou " + pontos + " de " +
        perguntas.length + " perguntas!";

    document.getElementById("pontuacao").textContent =
        "Sua pontuação: " +
        (pontos * 20) + "%";

    document.getElementById("reiniciar").hidden = false;
}

function reiniciar() {
    indice = 0;
    pontos = 0;
    document.getElementById("reiniciar").hidden = true;
    mostrarPergunta();
}

mostrarPergunta();
</script>

</body>
</html>
