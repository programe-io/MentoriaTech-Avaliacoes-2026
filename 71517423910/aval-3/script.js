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

function calcularIMC(peso, altura) {
  if (!altura || altura <= 0) return 0;
  return peso / (altura * altura);
}

function classificarIMC(imc) {
  if (imc < 18.5) return "Abaixo do peso";
  if (imc < 25) return "Peso normal";
  if (imc < 30) return "Sobrepeso";
  return "Obesidade";
}

function salvarPessoas() {
  localStorage.setItem(CHAVE_PESSOAS, JSON.stringify(pessoas));
}

function carregarPessoas() {
  const dadosSalvos = localStorage.getItem(CHAVE_PESSOAS);
  if (dadosSalvos) {
    pessoas = JSON.parse(dadosSalvos);
    const maiorId = pessoas.reduce((max, p) => Math.max(max, p.id || 0), 0);
    contadorCodigo = maiorId;
  } else {
    pessoas = [...pessoasIniciais];
    salvarPessoas();
  }
}

function renderizarTabela() {
  if (!tabelaPessoas) return;
  tabelaPessoas.innerHTML = "";

  pessoas.forEach((pessoa) => {
    const imc = calcularIMC(pessoa.peso, pessoa.altura);
    const classificacao = classificarIMC(imc);

    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${pessoa.id}</td>
      <td>${pessoa.nome}</td>
      <td>${pessoa.idade}</td>
      <td>${pessoa.altura.toFixed(2)}</td>
      <td>${pessoa.peso.toFixed(1)}</td>
      <td>${imc.toFixed(2)}</td>
      <td>${classificacao}</td>
    `;
    tabelaPessoas.appendChild(tr);
  });
}

function validarDados(dados) {
  if (!dados.nome) return "Informe o nome.";
  if (!Number.isFinite(dados.idade) || dados.idade <= 0) return "Informe uma idade válida.";
  if (!Number.isFinite(dados.altura) || dados.altura <= 0) return "Informe uma altura válida (em metros).";
  if (!Number.isFinite(dados.peso) || dados.peso <= 0) return "Informe um peso válido (em kg).";
  return "";
}

if (formPessoa) {
  formPessoa.addEventListener("submit", (event) => {
    event.preventDefault();
    const dados = lerFormulario();
    const erro = validarDados(dados);

    if (erro) {
      if (mensagemErro) mensagemErro.textContent = erro;
      return;
    }

    if (mensagemErro) mensagemErro.textContent = "";

    const novaPessoa = {
      id: gerarCodigo(),
      ...dados,
    };

    pessoas.push(novaPessoa);
    salvarPessoas();
    renderizarTabela();
    formPessoa.reset();
    inputNome?.focus();
  });
}

carregarPessoas();
renderizarTabela();