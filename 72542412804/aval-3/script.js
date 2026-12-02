"use strict";

const CHAVE_PESSOAS = "pessoas";
const formPessoa = document.getElementById("formPessoa");
const inputNome = document.getElementById("nome");
const inputIdade = document.getElementById("idade");
const inputAltura = document.getElementById("altura");
const inputPeso = document.getElementById("peso");
const mensagemDeErro = document.getElementById("erro");
const corpoTabela = document.getElementById("corpoTabela");
const estadoVazio = document.getElementById("estadoVazio");
const totalPessoas = document.getElementById("totalPessoas");
const textoTotal = document.getElementById("textoTotal");
const contadorTabela = document.getElementById("contadorTabela");
const resumoIMC = document.getElementById("resumoIMC");
const statusAcessivel = document.getElementById("statusAcessivel");

let pessoas = carregarPessoas();
let proximoCodigo = ajustarContadorCodigo(pessoas);
render();

/** Converte valores decimais digitados com vírgula ou ponto em número. */
function lerNumero(valor) {
  const texto = String(valor).trim().replace(",", ".");
  return texto === "" ? Number.NaN : Number(texto);
}

/** Lê os campos do formulário e retorna um objeto com os dados da pessoa. */
function lerFormulario() {
  return {
    nome: inputNome.value.trim(),
    idade: Number(inputIdade.value),
    altura: lerNumero(inputAltura.value),
    peso: lerNumero(inputPeso.value),
  };
}

/** Retorna a primeira mensagem de validação encontrada ou uma string vazia. */
function validarDados(dados) {
  if (dados.nome.length < 2) {
    return "Informe o nome com no mínimo duas letras.";
  }
  if (!Number.isInteger(dados.idade) || dados.idade < 1 || dados.idade > 120) {
    return "A idade deve ser um número inteiro entre 1 e 120.";
  }
  if (!Number.isFinite(dados.altura) || dados.altura < 0.5 || dados.altura > 2.5) {
    return "A altura deve ser um número entre 0,5 m e 2,5 m.";
  }
  if (!Number.isFinite(dados.peso) || dados.peso < 2 || dados.peso > 500) {
    return "O peso deve ser um número entre 2 kg e 500 kg.";
  }
  return "";
}

function mostrarErro(texto) {
  mensagemDeErro.textContent = texto;
  mensagemDeErro.hidden = false;
}

function limparErro() {
  mensagemDeErro.textContent = "";
  mensagemDeErro.hidden = true;
}

/** Calcula o IMC: peso em kg dividido pelo quadrado da altura em metros. */
function calcularIMC(peso, altura) {
  return peso / (altura * altura);
}

/** Associa o resultado do IMC a uma descrição e a uma classe visual. */
function classificarIMC(imc) {
  if (imc < 18.5) return { texto: "Abaixo do peso", classe: "status-baixo" };
  if (imc < 25) return { texto: "Peso normal", classe: "status-normal" };
  if (imc < 30) return { texto: "Sobrepeso", classe: "status-sobrepeso" };
  if (imc < 35) return { texto: "Obesidade grau I", classe: "status-obesidade" };
  if (imc < 40) return { texto: "Obesidade grau II", classe: "status-obesidade" };
  return { texto: "Obesidade grau III", classe: "status-obesidade" };
}

function formatar(valor, casas) {
  return new Intl.NumberFormat("pt-BR", {
    minimumFractionDigits: casas,
    maximumFractionDigits: casas,
  }).format(valor);
}

function criarCelula(texto, classe) {
  const celula = document.createElement("td");
  if (classe) celula.className = classe;
  celula.textContent = texto;
  return celula;
}

/** Monta uma linha da tabela sem interpretar os dados do usuário como HTML. */
function criarLinha(pessoa) {
  const linha = document.createElement("tr");
  const imc = calcularIMC(pessoa.peso, pessoa.altura);
  const classificacao = classificarIMC(imc);

  const celulaNome = document.createElement("td");
  const nome = document.createElement("span");
  nome.className = "person-name";
  nome.textContent = pessoa.nome;
  const codigo = document.createElement("span");
  codigo.className = "person-code";
  codigo.textContent = `Registro #${pessoa.id}`;
  celulaNome.append(nome, codigo);
  linha.appendChild(celulaNome);

  linha.appendChild(criarCelula(String(pessoa.idade)));
  linha.appendChild(criarCelula(`${formatar(pessoa.altura, 2)} m`));
  linha.appendChild(criarCelula(`${formatar(pessoa.peso, 1)} kg`));
  linha.appendChild(criarCelula(formatar(imc, 1), "imc-value"));

  const celulaClassificacao = document.createElement("td");
  const selo = document.createElement("span");
  selo.classList.add("status-badge", classificacao.classe);
  selo.textContent = classificacao.texto;
  celulaClassificacao.appendChild(selo);
  linha.appendChild(celulaClassificacao);

  const celulaAcao = document.createElement("td");
  const botaoApagar = document.createElement("button");
  botaoApagar.type = "button";
  botaoApagar.className = "delete-button";
  botaoApagar.dataset.id = String(pessoa.id);
  botaoApagar.setAttribute("aria-label", `Apagar registro de ${pessoa.nome}`);
  botaoApagar.title = "Apagar registro";
  botaoApagar.innerHTML = '<svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M4.5 6h11m-9.5 0 .6 10h6.8L14 6m-5.5 0V4.5h3V6m-3 3v4m3-4v4" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  celulaAcao.appendChild(botaoApagar);
  linha.appendChild(celulaAcao);
  return linha;
}

function render() {
  corpoTabela.replaceChildren();
  pessoas.forEach((pessoa) => corpoTabela.appendChild(criarLinha(pessoa)));

  const quantidade = pessoas.length;
  totalPessoas.textContent = String(quantidade);
  textoTotal.textContent = quantidade === 1 ? "registro" : "registros";
  contadorTabela.textContent = String(quantidade);
  estadoVazio.hidden = quantidade > 0;

  if (quantidade === 0) {
    resumoIMC.textContent = "Adicione a primeira pessoa para começar.";
    return;
  }

  const media = pessoas.reduce((soma, pessoa) => soma + calcularIMC(pessoa.peso, pessoa.altura), 0) / quantidade;
  resumoIMC.textContent = `IMC médio: ${formatar(media, 1)} · referência geral`;
}

function salvar() {
  try {
    localStorage.setItem(CHAVE_PESSOAS, JSON.stringify(pessoas));
    return true;
  } catch (erro) {
    console.error("Não foi possível salvar os registros no navegador.", erro);
    mostrarErro("Não foi possível salvar os dados neste navegador. Verifique as permissões de armazenamento.");
    return false;
  }
}

function carregarPessoas() {
  let dadosSalvos;
  try {
    dadosSalvos = localStorage.getItem(CHAVE_PESSOAS);
  } catch (erro) {
    console.error("Não foi possível acessar os registros salvos.", erro);
    mostrarErro("Não foi possível acessar os dados salvos neste navegador.");
    return [];
  }

  if (dadosSalvos === null) return [];

  try {
    const lista = JSON.parse(dadosSalvos);
    if (!Array.isArray(lista)) {
      throw new TypeError("Os dados salvos não são uma lista.");
    }
    const validas = lista.filter((pessoa) =>
      pessoa && Number.isSafeInteger(pessoa.id) && pessoa.id > 0 &&
      typeof pessoa.nome === "string" && pessoa.nome.trim().length >= 2 &&
      Number.isInteger(pessoa.idade) && pessoa.idade >= 1 && pessoa.idade <= 120 &&
      Number.isFinite(pessoa.altura) && pessoa.altura >= 0.5 && pessoa.altura <= 2.5 &&
      Number.isFinite(pessoa.peso) && pessoa.peso >= 2 && pessoa.peso <= 500
    );
    if (validas.length !== lista.length) {
      mostrarErro("Alguns dados salvos estavam inválidos e foram ignorados.");
    }
    return validas;
  } catch (erro) {
    console.error("Não foi possível interpretar os registros salvos.", erro);
    mostrarErro("Os dados salvos não puderam ser lidos. A lista foi iniciada vazia.");
    return [];
  }
}

function ajustarContadorCodigo(lista) {
  let maior = 0;
  lista.forEach((pessoa) => {
    if (pessoa.id > maior) maior = pessoa.id;
  });
  return maior + 1;
}

function adicionarPessoa(dados) {
  pessoas.push({
    id: proximoCodigo,
    nome: dados.nome,
    idade: dados.idade,
    altura: dados.altura,
    peso: dados.peso,
  });
  proximoCodigo += 1;
}

formPessoa.addEventListener("submit", (evento) => {
  evento.preventDefault();
  const dados = lerFormulario();
  const erro = validarDados(dados);
  if (erro !== "") {
    mostrarErro(erro);
    return;
  }

  limparErro();
  adicionarPessoa(dados);
  salvar();
  formPessoa.reset();
  inputNome.focus();
  render();
  statusAcessivel.textContent = `${dados.nome} foi adicionada à lista.`;
});

corpoTabela.addEventListener("click", (evento) => {
  const botao = evento.target.closest("button[data-id]");
  if (!botao) return;

  const id = Number(botao.dataset.id);
  const pessoa = pessoas.find((item) => item.id === id);
  if (!pessoa) return;

  pessoas = pessoas.filter((item) => item.id !== id);
  salvar();
  render();
  statusAcessivel.textContent = `Registro de ${pessoa.nome} apagado.`;
});
