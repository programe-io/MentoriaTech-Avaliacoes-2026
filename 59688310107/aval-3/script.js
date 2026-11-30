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
let proximold = Math.max(0, ...pessoas.map(p => p.id)) + 1;
let editando = null;

function calcularIMC(peso, altura) {
    return peso / (altura * altura);
}

function classificarIMC(inc) {
    if (inc < 18.5) return ["Abaixo do peso", "abaixo"];
    if (inc < 25) return ["peso normal", "normal"];
    if (inc < 38) return ["Sobrepeso", "sobre peso"];
    return ["Obesidade", "obesidade"];
}

function formatar(valor, casas) {
    