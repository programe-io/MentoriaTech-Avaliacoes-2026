
const tela = document.getElementById("tela");
const operacaoTela = document.getElementById("operacao");
const botoes = document.querySelector(".botoes");

let valorAtual = "0";
let valorAnterior = null;
let operadorAtual = null;
let aguardandoNovoNumero = false;

// Atualizar a tela
function atualizarTela() {
    tela.textContent = valorAtual;

    if (valorAnterior !== null && operadorAtual !== null) {
        operacaoTela.textContent =
            valorAnterior + " " + operadorAtual;
    } else {
        operacaoTela.textContent = "";
    }
}

// Adicionar número
function adicionarNumero(numero) {
    if (aguardandoNovoNumero) {
        valorAtual = numero;
        aguardandoNovoNumero = false;
    } else {
        valorAtual = valorAtual === "0"
            ? numero
            : valorAtual + numero;
    }

    atualizarTela();
}

// Adicionar decimal
function adicionarDecimal() {
    if (aguardandoNovoNumero) {
        valorAtual = "0.";
        aguardandoNovoNumero = false;
    } else if (!valorAtual.includes(".")) {
        valorAtual += ".";
    }

    atualizarTela();
}

// Escolher operador
function escolherOperador(operador) {
    if (operadorAtual !== null && !aguardandoNovoNumero) {
        calcular();
    }

    valorAnterior = Number(valorAtual);
    operadorAtual = operador;
    aguardandoNovoNumero = true;

    atualizarTela();
}

// Fazer cálculo
function calcular() {
    if (operadorAtual === null || valorAnterior === null) {
        return;
    }

    const segundoValor = Number(valorAtual);
    let resultado;

    switch (operadorAtual) {
        case "+":
            resultado = valorAnterior + segundoValor;
            break;

        case "-":
            resultado = valorAnterior - segundoValor;
            break;

        case "*":
            resultado = valorAnterior * segundoValor;
            break;

        case "/":
            if (segundoValor === 0) {
                valorAtual = "Erro";
                valorAnterior = null;
                operadorAtual = null;
                aguardandoNovoNumero = true;
                atualizarTela();
                return;
            }
            resultado = valorAnterior / segundoValor;
            break;
    }

    // Evitar números muito longos
    valorAtual = String(Number(resultado.toPrecision(12)));

    valorAnterior = null;
    operadorAtual = null;
    aguardandoNovoNumero = true;

    atualizarTela();
}

// Porcentagem
function porcentagem() {
    valorAtual = String(Number(valorAtual) / 100);
    atualizarTela();
}

// Limpar calculadora
function limpar() {
    valorAtual = "0";
    valorAnterior = null;
    operadorAtual = null;
    aguardandoNovoNumero = false;

    atualizarTela();
}

// Apagar último dígito
function apagar() {
    if (aguardandoNovoNumero) return;

    if (valorAtual.length > 1) {
        valorAtual = valorAtual.slice(0, -1);
    } else {
        valorAtual = "0";
    }

    atualizarTela();
}

// Clique nos botões
botoes.addEventListener("click", function(event) {
    const botao = event.target;

    if (botao.tagName !== "BUTTON") return;

    const acao = botao.dataset.action;
    const valor = botao.dataset.value;

    switch (acao) {
        case "numero":
            adicionarNumero(valor);
            break;

        case "decimal":
            adicionarDecimal();
            break;

        case "operador":
            escolherOperador(valor);
            break;

        case "igual":
            calcular();
            break;

        case "porcentagem":
            porcentagem();
            break;

        case "limpar":
            limpar();
            break;

        case "apagar":
            apagar();
            break;
    }
});

// Teclado
document.addEventListener("keydown", function(event) {
    const tecla = event.key;

    if (/^[0-9]$/.test(tecla)) {
        adicionarNumero(tecla);
    } else if (tecla === ".") {
        adicionarDecimal();
    } else if (["+", "-", "*", "/"].includes(tecla)) {
        escolherOperador(tecla);
    } else if (tecla === "Enter" || tecla === "=") {
        event.preventDefault();
        calcular();
    } else if (tecla === "Backspace") {
        apagar();
    } else if (tecla === "Escape") {
        limpar();
    } else if (tecla === "%") {
        porcentagem();
    }
});

// Inicializar
atualizarTela();
