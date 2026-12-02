
const resultado = document.getElementById("resultado");
const operacao = document.getElementById("operacao");

let expressao = "";

function atualizar() {
    resultado.value = expressao || "0";
}

function adicionar(valor) {
    const operadores = ["+", "-", "*", "/"];

    if (valor === ".") {
        const atual = expressao.split(/[+\-*/]/).pop();

        if (atual.includes(".")) return;

        if (atual === "") valor = "0.";
    }

    if (operadores.includes(valor)) {
        if (expressao === "" && valor !== "-") return;

        if (operadores.includes(expressao.slice(-1))) {
            expressao = expressao.slice(0, -1);
        }
    }

    expressao += valor;
    atualizar();
}

function limpar() {
    expressao = "";
    operacao.textContent = "";
    atualizar();
}

function apagar() {
    expressao = expressao.slice(0, -1);
    atualizar();
}

function porcentagem() {
    if (!expressao) return;

    const numeros = expressao.match(/(\d+\.?\d*)$/);

    if (!numeros) return;

    const valor = Number(numeros[0]) / 100;

    expressao = expressao.slice(0, -numeros[0].length) + valor;

    atualizar();
}

function calcular() {
    if (!expressao) return;

    try {
        if (!/^[0-9+\-*/. ]+$/.test(expressao)) {
            throw new Error("Expressão inválida");
        }

        const resultadoFinal = Function(
            '"use strict"; return (' + expressao + ')'
        )();

        if (!Number.isFinite(resultadoFinal)) {
            throw new Error("Resultado inválido");
        }

        operacao.textContent = expressao + " =";

        expressao = String(
            Number(resultadoFinal.toPrecision(12))
        );

        atualizar();

    } catch (erro) {
        resultado.value = "Erro";
        expressao = "";
    }
}

// Suporte ao teclado
document.addEventListener("keydown", (event) => {
    if ("0123456789.+-*/".includes(event.key)) {
        adicionar(event.key);
    }

    if (event.key === "Enter") {
        calcular();
    }

    if (event.key === "Backspace") {
        apagar();
    }

    if (event.key === "Escape") {
        limpar();
    }
});

atualizar();
