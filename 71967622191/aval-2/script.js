// =====================================================================
//  PROJETO 2 - GERENCIADOR DE TAREFAS
//  Arquivos: index.html + style.css + app.js (deixe os 3 na mesma pasta)
// =====================================================================


// =====================================================================
//  PARTE 1 - PERSONALIZE AQUI
//  Mude só o que está entre aspas "" ou os números. Não apague as
//  aspas, as vírgulas nem o ponto e vírgula (;).
// =====================================================================

const NOME_DO_ALUNO = "Seu Nome Aqui";            // MUDE AQUI: escreva o seu nome
const NOME_DA_LISTA = "Minhas tarefas da semana"; // MUDE AQUI: nome da sua lista

// MUDE AQUI: as tarefas que já começam cadastradas na sua página
// (título com 5 letras ou mais; prioridade: 1 = alta, 2 = média, 3 = baixa)
// Para ter mais tarefas, copie uma linha e mude os dados.
const TAREFAS_INICIAIS = [
  { titulo: "Estudar JavaScript",           prioridade: 1 },
  { titulo: "Fazer o trabalho de Mentoria", prioridade: 2 },
  { titulo: "Organizar o caderno",          prioridade: 3 }
];

// =====================================================================
//  FIM DA PARTE 1 - daqui para baixo NÃO precisa mudar nada
// =====================================================================


// ---------- Nome do aluno e da lista na página ----------
document.title = "Gerenciador de Tarefas - " + NOME_DA_LISTA;
document.querySelector("h1").textContent = "Gerenciador de Tarefas";
document.getElementById("subtitulo").textContent = NOME_DA_LISTA + " | Aluno(a): " + NOME_DO_ALUNO;

// ---------- Lista de tarefas ----------
let tarefas = [];

// Gerador de código: sempre aumenta, nunca repete
let contadorCodigo = 0;
function gerarCodigo() {
  contadorCodigo = contadorCodigo + 1;
  return contadorCodigo;
}

// ---------- Elementos da página ----------
const form = document.getElementById("form-tarefa");
const inputTitulo = document.getElementById("input-titulo");
const selectPrioridade = document.getElementById("select-prioridade");
const erro = document.getElementById("erro");
const tabelaTarefas = document.getElementById("tabela-tarefas");


// =====================================================================
//  REGRAS DO SISTEMA
// =====================================================================

function validarDadosDaTarefa(titulo, prioridade) {
  if (titulo.length < 5) {
    throw new Error("O título deve ter no mínimo cinco caracteres");
  }
  if (!(prioridade >= 1 && prioridade <= 3)) {
    throw new Error("A prioridade deve estar entre 1 e 3");
  }
}

function buscarTarefa(codigo) {
  const tarefa = tarefas.find((t) => t.codigo === codigo);
  if (!tarefa) {
    throw new Error("Código " + codigo + " não encontrado");
  }
  return tarefa;
}

// status: true = em execução | false = concluída
function cadastrarTarefa(titulo, prioridade) {
  validarDadosDaTarefa(titulo, prioridade);

  const novaTarefa = {
    codigo: gerarCodigo(),
    titulo: titulo,
    prioridade: prioridade,
    status: true
  };

  tarefas.push(novaTarefa);
}

function listarTarefas() {
  return tarefas;
}

function concluirTarefa(codigo) {
  const tarefa = buscarTarefa(codigo);
  if (tarefa.status === false) {
    throw new Error("A tarefa " + codigo + " já estava concluída");
  }
  tarefa.status = false;
}

function alterarPrioridade(codigo, novaPrioridade) {
  const tarefa = buscarTarefa(codigo);
  validarDadosDaTarefa(tarefa.titulo, novaPrioridade);
  tarefa.prioridade = novaPrioridade;
}

const NOMES_PRIORIDADE = {
  1: { texto: "1 - Alta", classe: "alta" },
  2: { texto: "2 - Média", classe: "media" },
  3: { texto: "3 - Baixa", classe: "baixa" }
};


// =====================================================================
//  MENSAGEM DE ERRO
// =====================================================================

function mostrarErro(mensagem) {
  erro.textContent = mensagem;
  erro.hidden = false;
}

function esconderErro() {
  erro.textContent = "";
  erro.hidden = true;
}


// =====================================================================
//  TABELA
// =====================================================================

function criarCelula(texto) {
  const td = document.createElement("td");
  td.textContent = texto;
  return td;
}

function criarSelo(texto, classe) {
  const td = document.createElement("td");
  const selo = document.createElement("span");
  selo.className = "selo " + classe;
  selo.textContent = texto;
  td.appendChild(selo);
  return td;
}

function criarBotao(texto, acao, desativado) {
  const botao = document.createElement("button");
  botao.type = "button";
  botao.textContent = texto;
  botao.dataset.acao = acao;
  botao.disabled = desativado;
  return botao;
}

// Lista de prioridade dentro da linha: escolher outra já altera a prioridade
function criarSelectPrioridade(prioridadeAtual) {
  const select = document.createElement("select");
  select.dataset.acao = "prioridade";
  select.setAttribute("aria-label", "Mudar prioridade");
  [1, 2, 3].forEach((numero) => {
    const opcao = document.createElement("option");
    opcao.value = numero;
    opcao.textContent = NOMES_PRIORIDADE[numero].texto;
    if (numero === prioridadeAtual) opcao.selected = true;
    select.appendChild(opcao);
  });
  return select;
}

function criarLinha(tarefa) {
  const tr = document.createElement("tr");
  tr.dataset.codigo = tarefa.codigo;
  if (!tarefa.status) tr.classList.add("concluida");

  const prioridade = NOMES_PRIORIDADE[tarefa.prioridade];

  tr.appendChild(criarCelula(tarefa.codigo));
  tr.appendChild(criarCelula(tarefa.titulo));
  tr.appendChild(criarSelo(prioridade.texto, prioridade.classe));
  tr.appendChild(
    tarefa.status ? criarSelo("Em execução", "andamento") : criarSelo("Concluída", "feita")
  );

  const tdAcoes = document.createElement("td");
  tdAcoes.className = "acoes";
  tdAcoes.appendChild(criarBotao("Concluir", "concluir", !tarefa.status));
  tdAcoes.appendChild(criarSelectPrioridade(tarefa.prioridade));
  tr.appendChild(tdAcoes);

  return tr;
}

function atualizarResumo() {
  const lista = listarTarefas();
  const andamento = lista.filter((t) => t.status).length;
  document.getElementById("resumo-total").textContent = lista.length;
  document.getElementById("resumo-andamento").textContent = andamento;
  document.getElementById("resumo-concluidas").textContent = lista.length - andamento;
}

function render() {
  tabelaTarefas.innerHTML = "";
  const lista = listarTarefas();

  if (lista.length === 0) {
    const tr = document.createElement("tr");
    const td = document.createElement("td");
    td.colSpan = 5;
    td.className = "vazio";
    td.textContent = "Nenhuma tarefa cadastrada ainda";
    tr.appendChild(td);
    tabelaTarefas.appendChild(tr);
  } else {
    lista.forEach((tarefa) => {
      tabelaTarefas.appendChild(criarLinha(tarefa));
    });
  }

  atualizarResumo();
}


// =====================================================================
//  AÇÕES: cadastrar, concluir, mudar prioridade
// =====================================================================

form.addEventListener("submit", function (evento) {
  evento.preventDefault(); // não deixa a página recarregar

  const titulo = inputTitulo.value.trim();
  const prioridade = Number(selectPrioridade.value);

  try {
    cadastrarTarefa(titulo, prioridade);
  } catch (e) {
    mostrarErro(e.message);
    return;
  }

  form.reset();
  selectPrioridade.value = "2";
  esconderErro();
  inputTitulo.focus();
  render();
});

// O botão Concluir fica dentro da tabela: usamos um só "ouvinte" para todos
tabelaTarefas.addEventListener("click", function (evento) {
  const botao = evento.target.closest("button");
  if (!botao) return;

  const codigo = Number(botao.closest("tr").dataset.codigo);

  try {
    if (botao.dataset.acao === "concluir") {
      concluirTarefa(codigo);
    }
  } catch (e) {
    mostrarErro(e.message);
    return;
  }

  esconderErro();
  render();
});

// Quando escolher outra prioridade na lista da linha
tabelaTarefas.addEventListener("change", function (evento) {
  const select = evento.target.closest("select");
  if (!select) return;

  const codigo = Number(select.closest("tr").dataset.codigo);

  try {
    alterarPrioridade(codigo, Number(select.value));
  } catch (e) {
    mostrarErro(e.message);
  }

  render();
});

// ---------- Cadastra as tarefas iniciais e mostra a tabela ----------
TAREFAS_INICIAIS.forEach((t) => cadastrarTarefa(t.titulo, t.prioridade));
render();// =====================================================================
//  PROJETO 2 - GERENCIADOR DE TAREFAS
//  Arquivos: index.html + style.css + app.js (deixe os 3 na mesma pasta)
// =====================================================================


// =====================================================================
//  PARTE 1 - PERSONALIZE AQUI
//  Mude só o que está entre aspas "" ou os números. Não apague as
//  aspas, as vírgulas nem o ponto e vírgula (;).
// =====================================================================

const NOME_DO_ALUNO = "Seu Nome Aqui";            // MUDE AQUI: escreva o seu nome
const NOME_DA_LISTA = "Minhas tarefas da semana"; // MUDE AQUI: nome da sua lista

// MUDE AQUI: as tarefas que já começam cadastradas na sua página
// (título com 5 letras ou mais; prioridade: 1 = alta, 2 = média, 3 = baixa)
// Para ter mais tarefas, copie uma linha e mude os dados.
const TAREFAS_INICIAIS = [
  { titulo: "Estudar JavaScript",           prioridade: 1 },
  { titulo: "Fazer o trabalho de Mentoria", prioridade: 2 },
  { titulo: "Organizar o caderno",          prioridade: 3 }
];

// =====================================================================
//  FIM DA PARTE 1 - daqui para baixo NÃO precisa mudar nada
// =====================================================================


// ---------- Nome do aluno e da lista na página ----------
document.title = "Gerenciador de Tarefas - " + NOME_DA_LISTA;
document.querySelector("h1").textContent = "Gerenciador de Tarefas";
document.getElementById("subtitulo").textContent = NOME_DA_LISTA + " | Aluno(a): " + NOME_DO_ALUNO;

// ---------- Lista de tarefas ----------
let tarefas = [];

// Gerador de código: sempre aumenta, nunca repete
let contadorCodigo = 0;
function gerarCodigo() {
  contadorCodigo = contadorCodigo + 1;
  return contadorCodigo;
}

// ---------- Elementos da página ----------
const form = document.getElementById("form-tarefa");
const inputTitulo = document.getElementById("input-titulo");
const selectPrioridade = document.getElementById("select-prioridade");
const erro = document.getElementById("erro");
const tabelaTarefas = document.getElementById("tabela-tarefas");


// =====================================================================
//  REGRAS DO SISTEMA
// =====================================================================

function validarDadosDaTarefa(titulo, prioridade) {
  if (titulo.length < 5) {
    throw new Error("O título deve ter no mínimo cinco caracteres");
  }
  if (!(prioridade >= 1 && prioridade <= 3)) {
    throw new Error("A prioridade deve estar entre 1 e 3");
  }
}

function buscarTarefa(codigo) {
  const tarefa = tarefas.find((t) => t.codigo === codigo);
  if (!tarefa) {
    throw new Error("Código " + codigo + " não encontrado");
  }
  return tarefa;
}

// status: true = em execução | false = concluída
function cadastrarTarefa(titulo, prioridade) {
  validarDadosDaTarefa(titulo, prioridade);

  const novaTarefa = {
    codigo: gerarCodigo(),
    titulo: titulo,
    prioridade: prioridade,
    status: true
  };

  tarefas.push(novaTarefa);
}

function listarTarefas() {
  return tarefas;
}

function concluirTarefa(codigo) {
  const tarefa = buscarTarefa(codigo);
  if (tarefa.status === false) {
    throw new Error("A tarefa " + codigo + " já estava concluída");
  }
  tarefa.status = false;
}

function alterarPrioridade(codigo, novaPrioridade) {
  const tarefa = buscarTarefa(codigo);
  validarDadosDaTarefa(tarefa.titulo, novaPrioridade);
  tarefa.prioridade = novaPrioridade;
}

const NOMES_PRIORIDADE = {
  1: { texto: "1 - Alta", classe: "alta" },
  2: { texto: "2 - Média", classe: "media" },
  3: { texto: "3 - Baixa", classe: "baixa" }
};


// =====================================================================
//  MENSAGEM DE ERRO
// =====================================================================

function mostrarErro(mensagem) {
  erro.textContent = mensagem;
  erro.hidden = false;
}

function esconderErro() {
  erro.textContent = "";
  erro.hidden = true;
}


// =====================================================================
//  TABELA
// =====================================================================

function criarCelula(texto) {
  const td = document.createElement("td");
  td.textContent = texto;
  return td;
}

function criarSelo(texto, classe) {
  const td = document.createElement("td");
  const selo = document.createElement("span");
  selo.className = "selo " + classe;
  selo.textContent = texto;
  td.appendChild(selo);
  return td;
}

function criarBotao(texto, acao, desativado) {
  const botao = document.createElement("button");
  botao.type = "button";
  botao.textContent = texto;
  botao.dataset.acao = acao;
  botao.disabled = desativado;
  return botao;
}

// Lista de prioridade dentro da linha: escolher outra já altera a prioridade
function criarSelectPrioridade(prioridadeAtual) {
  const select = document.createElement("select");
  select.dataset.acao = "prioridade";
  select.setAttribute("aria-label", "Mudar prioridade");
  [1, 2, 3].forEach((numero) => {
    const opcao = document.createElement("option");
    opcao.value = numero;
    opcao.textContent = NOMES_PRIORIDADE[numero].texto;
    if (numero === prioridadeAtual) opcao.selected = true;
    select.appendChild(opcao);
  });
  return select;
}

function criarLinha(tarefa) {
  const tr = document.createElement("tr");
  tr.dataset.codigo = tarefa.codigo;
  if (!tarefa.status) tr.classList.add("concluida");

  const prioridade = NOMES_PRIORIDADE[tarefa.prioridade];

  tr.appendChild(criarCelula(tarefa.codigo));
  tr.appendChild(criarCelula(tarefa.titulo));
  tr.appendChild(criarSelo(prioridade.texto, prioridade.classe));
  tr.appendChild(
    tarefa.status ? criarSelo("Em execução", "andamento") : criarSelo("Concluída", "feita")
  );

  const tdAcoes = document.createElement("td");
  tdAcoes.className = "acoes";
  tdAcoes.appendChild(criarBotao("Concluir", "concluir", !tarefa.status));
  tdAcoes.appendChild(criarSelectPrioridade(tarefa.prioridade));
  tr.appendChild(tdAcoes);

  return tr;
}

function atualizarResumo() {
  const lista = listarTarefas();
  const andamento = lista.filter((t) => t.status).length;
  document.getElementById("resumo-total").textContent = lista.length;
  document.getElementById("resumo-andamento").textContent = andamento;
  document.getElementById("resumo-concluidas").textContent = lista.length - andamento;
}

function render() {
  tabelaTarefas.innerHTML = "";
  const lista = listarTarefas();

  if (lista.length === 0) {
    const tr = document.createElement("tr");
    const td = document.createElement("td");
    td.colSpan = 5;
    td.className = "vazio";
    td.textContent = "Nenhuma tarefa cadastrada ainda";
    tr.appendChild(td);
    tabelaTarefas.appendChild(tr);
  } else {
    lista.forEach((tarefa) => {
      tabelaTarefas.appendChild(criarLinha(tarefa));
    });
  }

  atualizarResumo();
}


// =====================================================================
//  AÇÕES: cadastrar, concluir, mudar prioridade
// =====================================================================

form.addEventListener("submit", function (evento) {
  evento.preventDefault(); // não deixa a página recarregar

  const titulo = inputTitulo.value.trim();
  const prioridade = Number(selectPrioridade.value);

  try {
    cadastrarTarefa(titulo, prioridade);
  } catch (e) {
    mostrarErro(e.message);
    return;
  }

  form.reset();
  selectPrioridade.value = "2";
  esconderErro();
  inputTitulo.focus();
  render();
});

// O botão Concluir fica dentro da tabela: usamos um só "ouvinte" para todos
tabelaTarefas.addEventListener("click", function (evento) {
  const botao = evento.target.closest("button");
  if (!botao) return;

  const codigo = Number(botao.closest("tr").dataset.codigo);

  try {
    if (botao.dataset.acao === "concluir") {
      concluirTarefa(codigo);
    }
  } catch (e) {
    mostrarErro(e.message);
    return;
  }

  esconderErro();
  render();
});

// Quando escolher outra prioridade na lista da linha
tabelaTarefas.addEventListener("change", function (evento) {
  const select = evento.target.closest("select");
  if (!select) return;

  const codigo = Number(select.closest("tr").dataset.codigo);

  try {
    alterarPrioridade(codigo, Number(select.value));
  } catch (e) {
    mostrarErro(e.message);
  }

  render();
});

// ---------- Cadastra as tarefas iniciais e mostra a tabela ----------
TAREFAS_INICIAIS.forEach((t) => cadastrarTarefa(t.titulo, t.prioridade));
render();