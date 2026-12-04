<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Minha Calculadora</title>
    <style>
        body {
            font-family: Arial;
            text-align: center;
            background: #e8e8ff;
            padding: 50px;
        \}

        .calculadora {
            background: white;
            padding: 25px;
            border-radius: 15px;
            max-width: 300px;
            margin: auto;
            box-shadow: 0 4px 10px #999;
        \}

        input, button {
            padding: 12px;
            margin: 8px;
            width: 80%;
            border-radius: 8px;
            border: 1px solid #aaa;
        \}

        button {
            background: #6845d9;
            color: white;
            cursor: pointer;
            border: none;
        \}

        button:hover {
            background: #4525a8;
        \}

        #resultado {
            font-weight: bold;
            color: #6845d9;
        \}
    </style>
</head>

<body>

    <div class="calculadora">
        <h1>Calculadora</h1>

        <input type="number" id="numero1" placeholder="Primeiro número">

        <input type="number" id="numero2" placeholder="Segundo número">

        <button onclick="somar()">Somar (+)</button>
        <button onclick="subtrair()">Subtrair (-)</button>
        <button onclick="multiplicar()">Multiplicar (×)</button>
        <button onclick="dividir()">Dividir (÷)</button>

        <h3 id="resultado">Resultado: </h3>
    </div>

    <script>
        function somar() {
            let n1 = Number(document.getElementById("numero1").value);
            let n2 = Number(document.getElementById("numero2").value);

            document.getElementById("resultado").innerHTML =
                "Resultado: " + (n1 + n2);
        \}

        function subtrair() {
            let n1 = Number(document.getElementById("numero1").value);
            let n2 = Number(document.getElementById("numero2").value);

            document.getElementById("resultado").innerHTML =
                "Resultado: " + (n1 - n2);
        \}

        function multiplicar() {
            let n1 = Number(document.getElementById("numero1").value);
            let n2 = Number(document.getElementById("numero2").value);

            document.getElementById("resultado").innerHTML =
                "Resultado: " + (n1 * n2);
        \}

        function dividir() {
            let n1 = Number(document.getElementById("numero1").value);
            let n2 = Number(document.getElementById("numero2").value);

            if (n2 === 0) {
                document.getElementById("resultado").innerHTML =
                    "Não é possível dividir por zero!";
            \} else {
                document.getElementById("resultado").innerHTML =
                    "Resultado: " + (n1 / n2);
            \}
        \}
    </script>

</body>
</html>
📚 2. O que você vai aprender?
JavaScript

Função

let

Criar variáveis

function

Criar funções

Number()

Converter texto em número

document.getElementById()

Encontrar elementos HTML

if / else

Criar condições

onclick

Executar uma ação ao clicar

🚀 3. Como executar?
Abra o Bloco de Notas.

Copie o código.

Salve com o nome index.html.

Abra o arquivo no Google Chrome.

Digite dois números e teste a calculadora!

🎓 Nome para apresentar na escola
Projeto: Calculadora Matemática utilizando JavaScript

Objetivo: desenvolver uma calculadora simples para realizar operações matemáticas utilizando conceitos básicos da linguagem JavaScript.

Se quiser, também posso criar um projeto ainda mais fácil, como um jogo de adivinhar números, com poucas linhas de JavaScript!


Para o projeto em JavaScript, esta é uma opção de deploy em nuvem.
Saiba mais


Shard Cloud
Deploy em minutos
Hospede bots, sites e SaaS. 7 dias grátis.
Anúncio

ChatGPT é uma IA e pode cometer erros.

Novo chat
Imagens
Plugins
Confira planos e preços
Ajuda

Pesquisa aprofundada
Configurações
Receba respostas personalizadas para você
Entre para receber respostas com base em chats salvos, além de criar imagens e carregar arquivos.

Chat com o ChatGPT$0