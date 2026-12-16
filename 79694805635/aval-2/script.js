
function somar(a, b) {
    return a + b;
\}

function subtrair(a, b) {
    return a - b;
\}

function multiplicar(a, b) {
    return a * b;
\}

function dividir(a, b) {
    if (b === 0) {
        return "Erro: divisão por zero!";
    \}
    return a / b;
\}

// Função principal
function calcular() {
    let num1 = parseFloat(prompt("Digite o primeiro número:"));
    let num2 = parseFloat(prompt("Digite o segundo número:"));
    let operacao = prompt("Escolha a operação: + , - , * , /");

    let resultado;

    switch (operacao) {
        case "+":
            resultado = somar(num1, num2);
            break;
        case "-":
            resultado = subtrair(num1, num2);
            break;
        case "*":
            resultado = multiplicar(num1, num2);
            break;
        case "/":
            resultado = dividir(num1, num2);
            break;
        default:
            resultado = "Operação inválida!";
    \}

    alert("Resultado: " + resultado);
\}

// Chamando a função
calcular();
E aqui está um exemplo com botão para usar dentro do HTML:
html
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <title>JS Botão</title>
</head>
<body>
    <button onclick="mensagem()">Clique aqui!</button>

    <script>
        function mensagem() {
            alert("Olá! Você clicou no botão! 😄");
        \}
    </script>
</body>
</html>

$0