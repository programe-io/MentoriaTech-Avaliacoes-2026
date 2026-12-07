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
  if (!peso || !altura || altura <= 0) return 0;
  return peso / (altura * altura);
}

function classificarIMC(imc) {
  if (imc < 18.5) return "Abaixo do peso";
  if (imc < 25) return "Peso normal";
  if (imc < 30) return "Sobrepeso";
  if (imc < 35) return "Obesidade grau I";
  if (imc < 40) return "Obesidade grau II";
  return "Obesidade grau III";
}

function salvarPessoas() {
  localStorage.setItem(CHAVE_PESSOAS, JSON.stringify(pessoas));
}

function sincronizarContadorCodigo() {
  const maiorId = pessoas.reduce((maior, pessoa) => {
    return pessoa.id > maior ? pessoa.id : maior;
  }, 0);
  contadorCodigo = maiorId;
}

function carregarPessoas() {
  const dadosSalvos = localStorage.getItem(CHAVE_PESSOAS);

  if (dadosSalvos) {
    pessoas = JSON.parse(dadosSalvos);
  } else {
    pessoas = [...pessoasIniciais];
    salvarPessoas();
  }

  sincronizarContadorCodigo();
}

function renderizarTabela() {
  if (!tabelaPessoas) return;

  tabelaPessoas.innerHTML = "";

  pessoas.forEach((pessoa) => {
    const imc = calcularIMC(pessoa.peso, pessoa.altura);
    const classificacao = classificarIMC(imc);

    const linha = document.createElement("tr");
    linha.innerHTML = `
      <td>${pessoa.id}</td>
      <td>${pessoa.nome}</td>
      <td>${pessoa.idade}</td>
      <td>${pessoa.altura.toFixed(2)}</td>
      <td>${pessoa.peso.toFixed(1)}</td>
      <td>${imc.toFixed(2)}</td>
      <td>${classificacao}</td>
    `;

    tabelaPessoas.appendChild(linha);
  });
}

function validarDados({ nome, idade, altura, peso }) {
  if (!nome) return "Preencha o nome.";
  if (!Number.isFinite(idade) || idade <= 0) return "Informe uma idade válida.";
  if (!Number.isFinite(altura) || altura <= 0 || altura > 3) return "Informe uma altura válida em metros (ex.: 1.70).";
  if (!Number.isFinite(peso) || peso <= 0) return "Informe um peso válido em kg.";
  return "";
}

function exibirErro(texto) {
  if (!mensagemErro) return;
  mensagemErro.textContent = texto;
}

if (formPessoa) {
  formPessoa.addEventListener("submit", (event) => {
    event.preventDefault();

    const dados = lerFormulario();
    const erro = validarDados(dados);

    if (erro) {
      exibirErro(erro);
      return;
    }

    exibirErro("");

    const novaPessoa = {
      id: gerarCodigo(),
      ...dados,
    };

    pessoas.push(novaPessoa);
    salvarPessoas();
    renderizarTabela();
    formPessoa.reset();
    inputNome.focus();
  });
}

carregarPessoas();
renderizarTabela();