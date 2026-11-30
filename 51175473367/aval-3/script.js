const $ = (id) => document.getElementById(id);

const form = $("form-pessoa");
const nome = $("input-nome");
const idade = $("input-idade");
const altura = $("input-altura");
const peso = $("input-peso");
const tabela = $("tabela-pessoas");
const erro = $("erro");

const CHAVE = "pessoas";
let pessoas = carregar();
let proximoId = Math.max(0, ...pessoas.map(p => p.id)) + 1;
let editando = null;

function calcularIMC(peso,altura) {
    return peso / (altura * altura);
}

function classificarIMC(imc) {
    if (imc < 18.5) return ["Abaixo do peso", "abaixo"];
    if (imc < 25) return ["Peso normal", "normal"];
    if (imc <  30) return ["Sobrepeso", "sobrepeso"];
    return ["Obesidade", "obesidade"];
}

function formatar(valor, casas) {
    return Number(valor).toLocaleString("pt-BR", {
        minimumFractionDigits: casas,
        maximumFractionDigits: casas
    });
}

function carregar() {
    
}