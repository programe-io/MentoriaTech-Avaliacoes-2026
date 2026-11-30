const $ = (id) => documento.getElementById(id);

const form = $("form-pessoa");
const nome = $("input-nome");
const idade = $("input-idade");
const altura = $("input-altura");
const peso = $("input-peso")
const tabela = $("tabela-pessoas");
const erro = $("erro");

const CHAVE = "pessoas";
let pessoas = carregar();
let proximoId = Math.max(0, ...pessoas.map(p => p.id)) + 1;
let editando = null;

function caulcularIMC(peso, altura){
    return peso / (altura * altura);
}

function classificarIMC(imc){
    if (imc < 18.5) return ["abaixo do peso", "abaixo"];
    if (imc < 25) return ["Peso normal", "normal"];
    if  
}