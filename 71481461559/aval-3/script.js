const CHAVE_STORAGE = "ficha_anamnese_imc_v1";

const formPessoa = document.querySelector("#form-pessoa");
const inputNome = document.querySelector("#nome");
const inputPeso = document.querySelector("#peso");
const inputAltura = document.querySelector("#altura");
const mensagemErro = document.querySelector("#mensagem-erro");
const corpoTabela = document.querySelector("#corpo-tabela");
const btnLimpar = document.querySelector("#btn-limpar");

let pessoas = carregarPessoas();
let proximoCodigo = obterProximoCodigo(pessoas);

function carregarPessoas() {
  try {
    const salvo = localStorage.getItem(CHAVE_STORAGE);
    const dados = salvo ? JSON.parse(salvo) : [];
    return Array.isArray(dados) ? dados : [];
  } catch {
    return [];
  }
}

function salvarPessoas() {
  localStorage.setItem(CHAVE_STORAGE, JSON.stringify(pessoas));
}

function obterProximoCodigo(lista) {
  let maiorId = 0;
  for (const pessoa of lista) {
    if (pessoa.id > maiorId) {
      maiorId = pessoa.id;
    }
  }
  return maiorId + 1;
}

function mostrarErro(texto) {
  mensagemErro.textContent = texto;
  mensagemErro.hidden = false;
}

function limparErro() {
  mensagemErro.textContent = "";
  mensagemErro.hidden = true;
}

function formatar(valor, casasDecimais = 2) {
  return valor.toLocaleString("pt-BR", {
    minimumFractionDigits: casasDecimais,
    maximumFractionDigits: casasDecimais,
  });
}

function calcularImc(peso, altura) {
  return peso / (altura * altura);
}

function classificarImc(imc) {
  if (imc < 18.5) {
    return { texto: "Abaixo do peso", classe: "imc-baixo" };
  }
  if (imc < 25) {
    return { texto: "Peso normal", classe: "imc-normal" };
  }
  if (imc < 30) {
    return { texto: "Sobrepeso", classe: "imc-sobrepeso" };
  }
  return { texto: "Obesidade", classe: "imc-obesidade" };
}

function adicionarPessoa(nome, peso, altura) {
  const imc = calcularImc(peso, altura);
  const classificacao = classificarImc(imc);

  const novaPessoa = {
    id: proximoCodigo++,
    nome,
    peso,
    altura,
    imc,
    classificacao,
  };

  pessoas.push(novaPessoa);
  salvarPessoas();
}

function criarCelula(texto) {
  const td = document.createElement("td");
  td.textContent = texto;
  return td;
}

function criarLinha(pessoa) {
  const tr = document.createElement("tr");
  tr.dataset.id = String(pessoa.id);

  tr.appendChild(criarCelula(String(pessoa.id)));
  tr.appendChild(criarCelula(pessoa.nome));
  tr.appendChild(criarCelula(formatar(pessoa.peso, 1)));
  tr.appendChild(criarCelula(formatar(pessoa.altura, 2)));
  tr.appendChild(criarCelula(formatar(pessoa.imc, 2)));

  const tdClassificacao = document.createElement("td");
  const spanSelo = document.createElement("span");
  spanSelo.className = `selo ${pessoa.classificacao.classe}`;
  spanSelo.textContent = pessoa.classificacao.texto;
  tdClassificacao.appendChild(spanSelo);
  tr.appendChild(tdClassificacao);

  const tdAcoes = document.createElement("td");
  const btnRemover = document.createElement("button");
  btnRemover.type = "button";
  btnRemover.className = "btn-remover";
  btnRemover.dataset.acao = "remover";
  btnRemover.textContent = "Excluir";
  tdAcoes.appendChild(btnRemover);
  tr.appendChild(tdAcoes);

  return tr;
}

function render() {
  corpoTabela.innerHTML = "";

  if (pessoas.length === 0) {
    const tr = document.createElement("tr");
    const td = document.createElement("td");
    td.colSpan = 7;
    td.className = "mensagem-vazia";
    td.textContent = "Nenhuma pessoa cadastrada na ficha de anamnese.";
    tr.appendChild(td);
    corpoTabela.appendChild(tr);
    return;
  }

  for (const pessoa of pessoas) {
    const linha = criarLinha(pessoa);
    corpoTabela.appendChild(linha);
  }
}

formPessoa.addEventListener("submit", (event) => {
  event.preventDefault();
  limparErro();

  const nome = inputNome.value.trim();
  const peso = Number(inputPeso.value);
  const altura = Number(inputAltura.value);

  if (!nome) {
    mostrarErro("Preencha o nome antes de cadastrar.");
    inputNome.focus();
    return;
  }

  if (!Number.isFinite(peso) || peso <= 0) {
    mostrarErro("Informe um peso válido maior que zero.");
    inputPeso.focus();
    return;
  }

  if (!Number.isFinite(altura) || altura <= 0) {
    mostrarErro("Informe uma altura válida em metros (ex.: 1.70).");
    inputAltura.focus();
    return;
  }

  adicionarPessoa(nome, peso, altura);
  render();

  formPessoa.reset();
  inputNome.focus();
});

corpoTabela.addEventListener("click", (event) => {
  const botao = event.target.closest("button[data-acao='remover']");
  if (!botao) return;

  const linha = botao.closest("tr[data-id]");
  if (!linha) return;

  const id = Number(linha.dataset.id);
  pessoas = pessoas.filter((pessoa) => pessoa.id !== id);
  salvarPessoas();
  render();
});

btnLimpar.addEventListener("click", () => {
  if (pessoas.length === 0) return;
  pessoas = [];
  proximoCodigo = 1;
  salvarPessoas();
  render();
});

render();