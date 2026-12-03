
const tela = document.getElementById("tela");

let expressao = "";

// Atualizar a tela
function atualizar() {
    tela.value = expressao || "0";
}

// Adicionar números e operadores
function adicionar(valor) {
    if (tela.value === "Erro") {
        expressao = "";
    }

    expressao += valor;
    atualizar();
}

// Limpar toda a calculadora
function limpar() {
    expressao = "";
    atualizar();
}

// Apagar o último caractere
function apagar() {
    expressao = expressao.slice(0, -1);
    atualizar();
}

// Realizar os cálculos
function calcular() {
    try {
        if (!/^[0-9+\-*/.() ]+$/.test(expressao)) {
            throw new Error("Expressão inválida");
        }

        let resultado = Function(
            '"use strict"; return (' + expressao + ')'
        )();

        if (!Number.isFinite(resultado)) {
            throw new Error("Resultado inválido");
        }

        expressao = String(
            Number(resultado.toPrecision(12))
        );

        atualizar();

    } catch (erro) {
        expressao = "";
        tela.value = "Erro";
    }
}
