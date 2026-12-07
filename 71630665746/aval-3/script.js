const CHAVE_PESSOAS = "pessoas_imc"; // CORREÇÃO 1: Constante declarada

let contadorCodigo = 0;

function gerarCodigo() {
  return ++contadorCodigo;
}

const pessoasIniciais = [
  { id: gerarCodigo(), nome: "Maria Silva", idade: 30, altura: 1.65, peso: 60 },
  { id: gerarCodigo(), nome: "João Souza", idade: 45, altura: 1.80, peso: 95 },
];

let pessoas = [];

const tabelaPessoas = document.getElementById("tabela-pessoas");
const formPessoa = document.getElementById("form-pessoa");
const inputNome = document.getElementById("input-nome");
const inputIdade = document.getElementById("input-idade");
const inputAltura = document.getElementById("input-altura");
const inputPeso = document.getElementById("input-peso");
const mensagemErro = document.getElementById("erro");

function lerFormulario() {
  return {
    nome: inputNome.value.trim(),
    idade: Number(inputIdade.value),
    altura: Number(inputAltura.value),
    peso: Number(inputPeso.value),
  };
}



