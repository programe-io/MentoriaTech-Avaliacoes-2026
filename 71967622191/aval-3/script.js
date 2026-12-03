// =====================================================================
//  PROJETO 3 - FICHA DE ANAMNESE / CALCULADORA DE IMC
//  Arquivos: index.html + style.css + app.js (deixe os 3 na mesma pasta)
// =====================================================================


// =====================================================================
//  PARTE 1 - PERSONALIZE AQUI
//  Mude só o que está entre aspas "". Não apague as aspas nem o ponto
//  e vírgula (;).
// =====================================================================

const NOME_DO_ALUNO = "Seu Nome Aqui";                 // MUDE AQUI: o seu nome
const NOME_DO_SISTEMA = "Calculadora de IMC";          // MUDE AQUI: nome do sistema
const MENSAGEM_TABELA_VAZIA = "Nenhuma pessoa cadastrada ainda"; // MUDE AQUI

// =====================================================================
//  FIM DA PARTE 1 - daqui para baixo NÃO precisa mudar nada
// =====================================================================


// ---------- Escreve o nome do aluno e do sistema na página ----------
document.title = NOME_DO_SISTEMA;
document.querySelector("h1").textContent = NOME_DO_SISTEMA;
document.getElementById("subtitulo").textContent = "Aluno(a): " + NOME_DO_ALUNO;

// ---------- Dados ----------
let pessoas = [];          // lista com todas as pessoas cadastradas
let contadorCodigo = 0;    // para gerar o código (id) de cada pessoa
let idEmEdicao = null;     // guarda quem está sendo editado (null = ninguém)

function gerarCodigo() {
  contadorCodigo = contadorCodigo + 1;
  return contadorCodigo;
}

// ---------- Referências aos elementos da página ----------
const form = document.getElementById("form-pessoa");
const inputNome = document.getElementById("input-nome");
const inputIdade = document.getElementById("input-idade");
const inputAltura = document.getElementById("input-altura");
const inputPeso = document.getElementById("input-peso");
const btnSalvar = document.getElementById("btn-salvar");
const btnCancelar = document.getElementById("btn-cancelar");
const tituloForm = document.getElementById("titulo-form");
const erro = document.getElementById("erro");
const tabelaPessoas = document.getElementById("tabela-pessoas");


// =====================================================================
//  REGRAS DE NEGÓCIO (cálculos)
// =====================================================================

function calcularIMC(peso, altura) {
  return peso / (altura * altura);
}

function classificarIMC(imc) {
  if (imc < 18.5) return { texto: "Abaixo do peso", classe: "abaixo" };
  if (imc < 25) return { texto: "Peso normal", classe: "normal" };
  if (imc < 30) return { texto: "Sobrepeso", classe: "sobrepeso" };
  if (imc < 35) return { texto: "Obesidade grau I", classe: "obesidade" };
  if (imc < 40) return { texto: "Obesidade grau II", classe: "obesidade" };
  return { texto: "Obesidade grau III", classe: "obesidade" };
}

// Mostra números no padrão brasileiro (vírgula nos decimais)
function formatar(valor, casas) {
  return valor.toLocaleString("pt-BR", {
    minimumFractionDigits: casas,
    maximumFractionDigits: casas
  });
}


// =====================================================================
//  VALIDAÇÃO
// =====================================================================

function validarPessoa(nome, idade, altura, peso) {
  if (nome.trim().length < 2) {
    return { mensagem: "Informe um nome com pelo menos 2 letras.", campo: inputNome };
  }
  if (!(idade >= 1 && idade <= 120)) {
    return { mensagem: "A idade deve estar entre 1 e 120 anos.", campo: inputIdade };
  }
  if (!(altura >= 0.5 && altura <= 2.5)) {
    return { mensagem: "A altura deve estar entre 0,5 e 2,5 metros (ex.: 1.75).", campo: inputAltura };
  }
  if (!(peso >= 2 && peso <= 500)) {
    return { mensagem: "O peso deve estar entre 2 e 500 kg.", campo: inputPeso };
  }
  return null; // tudo certo
}

function mostrarErro(mensagem, campo) {
  erro.textContent = mensagem;
  erro.hidden = false;
  limparInvalidos();
  if (campo) {
    campo.classList.add("invalido");
    campo.focus();
  }
}

function limparInvalidos() {
  [inputNome, inputIdade, inputAltura, inputPeso].forEach((i) => i.classList.remove("invalido"));
}

function esconderErro() {
  erro.textContent = "";
  erro.hidden = true;
  limparInvalidos();
}


// =====================================================================
//  TABELA
// =====================================================================

function criarCelula(texto) {
  const td = document.createElement("td");
  td.textContent = texto;
  return td;
}

function criarLinha(pessoa) {
  const tr = document.createElement("tr");
  tr.dataset.id = pessoa.id;
  if (pessoa.id === idEmEdicao) tr.classList.add("em-edicao");

  const imc = calcularIMC(pessoa.peso, pessoa.altura);
  const classificacao = classificarIMC(imc);

  tr.appendChild(criarCelula(pessoa.nome));
  tr.appendChild(criarCelula(pessoa.idade));
  tr.appendChild(criarCelula(formatar(pessoa.altura, 2) + " m"));
  tr.appendChild(criarCelula(formatar(pessoa.peso, 1) + " kg"));
  tr.appendChild(criarCelula(formatar(imc, 1)));

  // Coluna da classificação (com a cor do selo)
  const tdClasse = document.createElement("td");
  const selo = document.createElement("span");
  selo.className = "selo " + classificacao.classe;
  selo.textContent = classificacao.texto;
  tdClasse.appendChild(selo);
  tr.appendChild(tdClasse);

  // Coluna dos botões Editar e Remover
  const tdAcoes = document.createElement("td");
  tdAcoes.className = "acoes";

  const btnEditar = document.createElement("button");
  btnEditar.type = "button";
  btnEditar.textContent = "Editar";
  btnEditar.dataset.acao = "editar";

  const btnRemover = document.createElement("button");
  btnRemover.type = "button";
  btnRemover.className = "remover";
  btnRemover.textContent = "Remover";
  btnRemover.dataset.acao = "remover";

  tdAcoes.appendChild(btnEditar);
  tdAcoes.appendChild(btnRemover);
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
    td.textContent = MENSAGEM_TABELA_VAZIA;
    tr.appendChild(td);
    tabelaPessoas.appendChild(tr);
    return;
  }

  pessoas.forEach((pessoa) => {
    tabelaPessoas.appendChild(criarLinha(pessoa));
  });
}


// =====================================================================
//  AÇÕES: salvar, editar, remover, cancelar
// =====================================================================

function limparFormulario() {
  form.reset();
  idEmEdicao = null;
  tituloForm.textContent = "Nova pessoa";
  btnSalvar.textContent = "Salvar";
  btnCancelar.hidden = true;
  esconderErro();
}

form.addEventListener("submit", function (evento) {
  evento.preventDefault(); // não deixa a página recarregar

  const nome = inputNome.value.trim();
  const idade = Number(inputIdade.value);
  const altura = Number(String(inputAltura.value).replace(",", "."));
  const peso = Number(String(inputPeso.value).replace(",", "."));

  const problema = validarPessoa(nome, idade, altura, peso);
  if (problema) {
    mostrarErro(problema.mensagem, problema.campo);
    return;
  }

  if (idEmEdicao === null) {
    // Cadastrando uma pessoa nova
    pessoas.push({ id: gerarCodigo(), nome: nome, idade: idade, altura: altura, peso: peso });
  } else {
    // Salvando a edição de quem já existe
    const pessoa = pessoas.find((p) => p.id === idEmEdicao);
    pessoa.nome = nome;
    pessoa.idade = idade;
    pessoa.altura = altura;
    pessoa.peso = peso;
  }

  limparFormulario();
  render();
});

btnCancelar.addEventListener("click", function () {
  limparFormulario();
  render();
});

// Os botões Editar/Remover ficam dentro da tabela: usamos um só "ouvinte"
tabelaPessoas.addEventListener("click", function (evento) {
  const botao = evento.target.closest("button");
  if (!botao) return;

  const linha = botao.closest("tr");
  const id = Number(linha.dataset.id);
  const pessoa = pessoas.find((p) => p.id === id);

  if (botao.dataset.acao === "editar") {
    idEmEdicao = id;
    inputNome.value = pessoa.nome;
    inputIdade.value = pessoa.idade;
    inputAltura.value = pessoa.altura;
    inputPeso.value = pessoa.peso;
    tituloForm.textContent = "Editando " + pessoa.nome;
    btnSalvar.textContent = "Salvar alterações";
    btnCancelar.hidden = false;
    esconderErro();
    inputNome.focus();
    render();
  }

  if (botao.dataset.acao === "remover") {
    // Primeiro clique: pede confirmação. Segundo clique: remove.
    if (botao.dataset.confirmar !== "sim") {
      botao.dataset.confirmar = "sim";
      botao.textContent = "Tem certeza?";
      return;
    }
    pessoas = pessoas.filter((p) => p.id !== id);
    if (idEmEdicao === id) limparFormulario();
    render();
  }
});

// ---------- Primeira exibição da tabela ----------
render();// =====================================================================
//  PROJETO 3 - FICHA DE ANAMNESE / CALCULADORA DE IMC
//  Arquivos: index.html + style.css + app.js (deixe os 3 na mesma pasta)
// =====================================================================


// =====================================================================
//  PARTE 1 - PERSONALIZE AQUI
//  Mude só o que está entre aspas "". Não apague as aspas nem o ponto
//  e vírgula (;).
// =====================================================================

const NOME_DO_ALUNO = "Seu Nome Aqui";                 // MUDE AQUI: o seu nome
const NOME_DO_SISTEMA = "Calculadora de IMC";          // MUDE AQUI: nome do sistema
const MENSAGEM_TABELA_VAZIA = "Nenhuma pessoa cadastrada ainda"; // MUDE AQUI

// =====================================================================
//  FIM DA PARTE 1 - daqui para baixo NÃO precisa mudar nada
// =====================================================================


// ---------- Escreve o nome do aluno e do sistema na página ----------
document.title = NOME_DO_SISTEMA;
document.querySelector("h1").textContent = NOME_DO_SISTEMA;
document.getElementById("subtitulo").textContent = "Aluno(a): " + NOME_DO_ALUNO;

// ---------- Dados ----------
let pessoas = [];          // lista com todas as pessoas cadastradas
let contadorCodigo = 0;    // para gerar o código (id) de cada pessoa
let idEmEdicao = null;     // guarda quem está sendo editado (null = ninguém)

function gerarCodigo() {
  contadorCodigo = contadorCodigo + 1;
  return contadorCodigo;
}

// ---------- Referências aos elementos da página ----------
const form = document.getElementById("form-pessoa");
const inputNome = document.getElementById("input-nome");
const inputIdade = document.getElementById("input-idade");
const inputAltura = document.getElementById("input-altura");
const inputPeso = document.getElementById("input-peso");
const btnSalvar = document.getElementById("btn-salvar");
const btnCancelar = document.getElementById("btn-cancelar");
const tituloForm = document.getElementById("titulo-form");
const erro = document.getElementById("erro");
const tabelaPessoas = document.getElementById("tabela-pessoas");


// =====================================================================
//  REGRAS DE NEGÓCIO (cálculos)
// =====================================================================

function calcularIMC(peso, altura) {
  return peso / (altura * altura);
}

function classificarIMC(imc) {
  if (imc < 18.5) return { texto: "Abaixo do peso", classe: "abaixo" };
  if (imc < 25) return { texto: "Peso normal", classe: "normal" };
  if (imc < 30) return { texto: "Sobrepeso", classe: "sobrepeso" };
  if (imc < 35) return { texto: "Obesidade grau I", classe: "obesidade" };
  if (imc < 40) return { texto: "Obesidade grau II", classe: "obesidade" };
  return { texto: "Obesidade grau III", classe: "obesidade" };
}

// Mostra números no padrão brasileiro (vírgula nos decimais)
function formatar(valor, casas) {
  return valor.toLocaleString("pt-BR", {
    minimumFractionDigits: casas,
    maximumFractionDigits: casas
  });
}


// =====================================================================
//  VALIDAÇÃO
// =====================================================================

function validarPessoa(nome, idade, altura, peso) {
  if (nome.trim().length < 2) {
    return { mensagem: "Informe um nome com pelo menos 2 letras.", campo: inputNome };
  }
  if (!(idade >= 1 && idade <= 120)) {
    return { mensagem: "A idade deve estar entre 1 e 120 anos.", campo: inputIdade };
  }
  if (!(altura >= 0.5 && altura <= 2.5)) {
    return { mensagem: "A altura deve estar entre 0,5 e 2,5 metros (ex.: 1.75).", campo: inputAltura };
  }
  if (!(peso >= 2 && peso <= 500)) {
    return { mensagem: "O peso deve estar entre 2 e 500 kg.", campo: inputPeso };
  }
  return null; // tudo certo
}

function mostrarErro(mensagem, campo) {
  erro.textContent = mensagem;
  erro.hidden = false;
  limparInvalidos();
  if (campo) {
    campo.classList.add("invalido");
    campo.focus();
  }
}

function limparInvalidos() {
  [inputNome, inputIdade, inputAltura, inputPeso].forEach((i) => i.classList.remove("invalido"));
}

function esconderErro() {
  erro.textContent = "";
  erro.hidden = true;
  limparInvalidos();
}


// =====================================================================
//  TABELA
// =====================================================================

function criarCelula(texto) {
  const td = document.createElement("td");
  td.textContent = texto;
  return td;
}

function criarLinha(pessoa) {
  const tr = document.createElement("tr");
  tr.dataset.id = pessoa.id;
  if (pessoa.id === idEmEdicao) tr.classList.add("em-edicao");

  const imc = calcularIMC(pessoa.peso, pessoa.altura);
  const classificacao = classificarIMC(imc);

  tr.appendChild(criarCelula(pessoa.nome));
  tr.appendChild(criarCelula(pessoa.idade));
  tr.appendChild(criarCelula(formatar(pessoa.altura, 2) + " m"));
  tr.appendChild(criarCelula(formatar(pessoa.peso, 1) + " kg"));
  tr.appendChild(criarCelula(formatar(imc, 1)));

  // Coluna da classificação (com a cor do selo)
  const tdClasse = document.createElement("td");
  const selo = document.createElement("span");
  selo.className = "selo " + classificacao.classe;
  selo.textContent = classificacao.texto;
  tdClasse.appendChild(selo);
  tr.appendChild(tdClasse);

  // Coluna dos botões Editar e Remover
  const tdAcoes = document.createElement("td");
  tdAcoes.className = "acoes";

  const btnEditar = document.createElement("button");
  btnEditar.type = "button";
  btnEditar.textContent = "Editar";
  btnEditar.dataset.acao = "editar";

  const btnRemover = document.createElement("button");
  btnRemover.type = "button";
  btnRemover.className = "remover";
  btnRemover.textContent = "Remover";
  btnRemover.dataset.acao = "remover";

  tdAcoes.appendChild(btnEditar);
  tdAcoes.appendChild(btnRemover);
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
    td.textContent = MENSAGEM_TABELA_VAZIA;
    tr.appendChild(td);
    tabelaPessoas.appendChild(tr);
    return;
  }

  pessoas.forEach((pessoa) => {
    tabelaPessoas.appendChild(criarLinha(pessoa));
  });
}


// =====================================================================
//  AÇÕES: salvar, editar, remover, cancelar
// =====================================================================

function limparFormulario() {
  form.reset();
  idEmEdicao = null;
  tituloForm.textContent = "Nova pessoa";
  btnSalvar.textContent = "Salvar";
  btnCancelar.hidden = true;
  esconderErro();
}

form.addEventListener("submit", function (evento) {
  evento.preventDefault(); // não deixa a página recarregar

  const nome = inputNome.value.trim();
  const idade = Number(inputIdade.value);
  const altura = Number(String(inputAltura.value).replace(",", "."));
  const peso = Number(String(inputPeso.value).replace(",", "."));

  const problema = validarPessoa(nome, idade, altura, peso);
  if (problema) {
    mostrarErro(problema.mensagem, problema.campo);
    return;
  }

  if (idEmEdicao === null) {
    // Cadastrando uma pessoa nova
    pessoas.push({ id: gerarCodigo(), nome: nome, idade: idade, altura: altura, peso: peso });
  } else {
    // Salvando a edição de quem já existe
    const pessoa = pessoas.find((p) => p.id === idEmEdicao);
    pessoa.nome = nome;
    pessoa.idade = idade;
    pessoa.altura = altura;
    pessoa.peso = peso;
  }

  limparFormulario();
  render();
});

btnCancelar.addEventListener("click", function () {
  limparFormulario();
  render();
});

// Os botões Editar/Remover ficam dentro da tabela: usamos um só "ouvinte"
tabelaPessoas.addEventListener("click", function (evento) {
  const botao = evento.target.closest("button");
  if (!botao) return;

  const linha = botao.closest("tr");
  const id = Number(linha.dataset.id);
  const pessoa = pessoas.find((p) => p.id === id);

  if (botao.dataset.acao === "editar") {
    idEmEdicao = id;
    inputNome.value = pessoa.nome;
    inputIdade.value = pessoa.idade;
    inputAltura.value = pessoa.altura;
    inputPeso.value = pessoa.peso;
    tituloForm.textContent = "Editando " + pessoa.nome;
    btnSalvar.textContent = "Salvar alterações";
    btnCancelar.hidden = false;
    esconderErro();
    inputNome.focus();
    render();
  }

  if (botao.dataset.acao === "remover") {
    // Primeiro clique: pede confirmação. Segundo clique: remove.
    if (botao.dataset.confirmar !== "sim") {
      botao.dataset.confirmar = "sim";
      botao.textContent = "Tem certeza?";
      return;
    }
    pessoas = pessoas.filter((p) => p.id !== id);
    if (idEmEdicao === id) limparFormulario();
    render();
  }
});

// ---------- Primeira exibição da tabela ----------
render();