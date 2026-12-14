let contadorCodigo = 0;
let pessoas = [];
const tabelaPessoas = document.getElementById("tabela-pessoas");
const formPessoa = document.getElementById("form-pessoa");
const mensagemDeErro = document.getElementById("erro");

function gerarCodigo() { return ++contadorCodigo; }
function formatar(valor, casas) {
  return valor.toLocaleString("pt-BR", { minimumFractionDigits: casas, maximumFractionDigits: casas });
}

// --- Regra de negócio ---
function calcularIMC(peso, altura) { return peso / (altura * altura); }

function classificarIMC(imc) {
  if (imc < 18.5) return { texto: "Abaixo do peso", classe: "abaixo" };
  if (imc < 25) return { texto: "Peso normal", classe: "normal" };
  if (imc < 30) return { texto: "Sobrepeso", classe: "sobrepeso" };
  if (imc < 35) return { texto: "Obesidade grau 1", classe: "obesidade" };
  if (imc < 40) return { texto: "Obesidade grau 2", classe: "obesidade" };
  return { texto: "Obesidade grau 3", classe: "obesidade" };
}

// --- Tabela ---
function criarCelula(texto) {
  const td = document.createElement("td");
  td.textContent = texto;
  return td;
}

function criarLinha(pessoa) {
  const tr = document.createElement("tr");
  tr.dataset.id = pessoa.id;
  const imc = calcularIMC(pessoa.peso, pessoa.altura);
  const classificacao = classificarIMC(imc);

  tr.appendChild(criarCelula(pessoa.nome));
  tr.appendChild(criarCelula(pessoa.idade));
  tr.appendChild(criarCelula(formatar(pessoa.altura, 2) + " m"));
  tr.appendChild(criarCelula(formatar(pessoa.peso, 1) + " KG"));
  tr.appendChild(criarCelula(formatar(imc, 1)));

  const tdClass = document.createElement("td");
  const selo = document.createElement("span");
  selo.className = "selo " + classificacao.classe;
  selo.textContent = classificacao.texto;
  tdClass.appendChild(selo);
  tr.appendChild(tdClass);

  const tdAcoes = document.createElement("td");
  const btn = document.createElement("button");
  btn.textContent = "Apagar";
  btn.onclick = () => apagarPessoa(pessoa.id);
  tdAcoes.appendChild(btn);
  tr.appendChild(tdAcoes);
  return tr;
}

function render() {
  tabelaPessoas.innerHTML = "";
  if (pessoas.length === 0) {
    const tr = document.createElement("tr");
    const td = document.createElement("td");
    td.colSpan = 7;
    td.className = "vazio";
    td.textContent = "Nenhuma pessoa cadastrada ainda";
    tr.appendChild(td);
    tabelaPessoas.appendChild(tr);
    return;
  }
  pessoas.forEach(p => tabelaPessoas.appendChild(criarLinha(p)));
}

function apagarPessoa(id) {
  pessoas = pessoas.filter(p => p.id !== id);
  salvar();
  render();
}

// --- Formulário ---
function lerFormulario() {
  return {
    nome: document.getElementById("nome").value.trim(),
    idade: Number(document.getElementById("idade").value),
    altura: Number(document.getElementById("altura").value),
    peso: Number(document.getElementById("peso").value)
  };
}

function validarDados(d) {
  if (d.nome.length < 2) return "Informe o nome com no mínimo duas letras.";
  if (!Number.isInteger(d.idade) || d.idade < 1 || d.idade > 120) return "A idade deve ser um número inteiro entre 1 e 120.";
  if (d.altura < 0.5 || d.altura > 2.5) return "A altura deve ser entre 0.5 e 2.5.";
  if (d.peso < 2 || d.peso > 500) return "O peso deve ser entre 2 e 500.";
  return "";
}

function mostrarErro(msg) { mensagemDeErro.textContent = msg; mensagemDeErro.hidden = false; }
function limparErro() { mensagemDeErro.hidden = true; mensagemDeErro.textContent = ""; }

function adicionarPessoa(dados) {
  pessoas.push({ id: gerarCodigo(), ...dados });
}

formPessoa.addEventListener("submit", (e) => {
  e.preventDefault();
  const dados = lerFormulario();
  const erro = validarDados(dados);
  if (erro !== "") { mostrarErro(erro); return; }
  limparErro();
  adicionarPessoa(dados);
  salvar();
  formPessoa.reset();
  document.getElementById("nome").focus();
  render();
});

// --- localStorage ---
const CHAVE = "pessoas";
function salvar() { localStorage.setItem(CHAVE, JSON.stringify(pessoas)); }

function carregarPessoas() {
  const salvo = localStorage.getItem(CHAVE);
  if (!salvo) return [];
  try {
    const dados = JSON.parse(salvo);
    return Array.isArray(dados) ? dados : [];
  } catch { return []; }
}

function ajustarContador() {
  let maior = 0;
  pessoas.forEach(p => { if (p.id > maior) maior = p.id; });
  contadorCodigo = maior;
}

pessoas = carregarPessoas();
ajustarContador();
render();