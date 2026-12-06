
"use strict";

/* =========================================
   VÉRTICE — SISTEMA DE GESTÃO DE ATIVIDADES
   ========================================= */

const CHAVE_ARMAZENAMENTO = "vertice_tarefas_v1";

let tarefas = [];
let proximoCodigo = 1;

/* ELEMENTOS DA INTERFACE */

const formTarefa = document.getElementById("formTarefa");
const campoTitulo = document.getElementById("tituloTarefa");
const campoPrioridade = document.getElementById("prioridadeTarefa");
const listaTarefas = document.getElementById("listaTarefas");

const campoBusca = document.getElementById("campoBusca");
const filtroStatus = document.getElementById("filtroStatus");
const filtroPrioridade = document.getElementById("filtroPrioridade");

const totalTarefas = document.getElementById("totalTarefas");
const tarefasPendentes = document.getElementById("tarefasPendentes");
const tarefasConcluidas = document.getElementById("tarefasConcluidas");
const tarefasPrioritarias = document.getElementById("tarefasPrioritarias");

const contadorVisivel = document.getElementById("contadorVisivel");
const resultadoBusca = document.getElementById("resultadoBusca");
const toastContainer = document.getElementById("toastContainer");

const menuToggle = document.getElementById("menuToggle");
const sidebar = document.getElementById("sidebar");


/* 1. VALIDAÇÃO DOS DADOS */

function validarDadosDaTarefa(titulo, prioridade) {
  if (typeof titulo !== "string" || titulo.trim().length < 5) {
    throw new Error("O título deve possuir pelo menos 5 caracteres.");
  }

  const prioridadeNumerica = Number(prioridade);

  if (![1, 2, 3].includes(prioridadeNumerica)) {
    throw new Error("A prioridade deve ser 1, 2 ou 3.");
  }

  return true;
}


/* 2. GERAÇÃO AUTOMÁTICA DE CÓDIGOS */

function gerarCodigo() {
  const codigo = `VT-${String(proximoCodigo).padStart(4, "0")}`;
  proximoCodigo++;

  return codigo;
}


/* 3. ARMAZENAMENTO DOS DADOS */

function salvarDados() {
  try {
    const dados = {
      tarefas: tarefas,
      proximoCodigo: proximoCodigo
    };

    localStorage.setItem(CHAVE_ARMAZENAMENTO, JSON.stringify(dados));

    return true;
  } catch (erro) {
    mostrarNotificacao(
      "Não foi possível salvar os dados neste navegador.",
      "erro"
    );

    return false;
  }
}


function carregarDados() {
  try {
    const dadosSalvos = localStorage.getItem(CHAVE_ARMAZENAMENTO);

    if (!dadosSalvos) {
      tarefas = [];
      proximoCodigo = 1;
      return;
    }

    const dados = JSON.parse(dadosSalvos);

    if (
      !dados ||
      !Array.isArray(dados.tarefas) ||
      !Number.isInteger(dados.proximoCodigo) ||
      dados.proximoCodigo < 1
    ) {
      throw new Error("Estrutura de dados inválida.");
    }

    tarefas = dados.tarefas;
    proximoCodigo = dados.proximoCodigo;

  } catch (erro) {
    tarefas = [];
    proximoCodigo = 1;

    localStorage.removeItem(CHAVE_ARMAZENAMENTO);

    mostrarNotificacao(
      "Os dados armazenados estavam inválidos e foram reiniciados.",
      "erro"
    );
  }
}


/* 4. CADASTRO DE TAREFAS */

function cadastrarTarefa(titulo, prioridade) {
  validarDadosDaTarefa(titulo, prioridade);

  const novaTarefa = {
    codigo: gerarCodigo(),
    titulo: titulo.trim(),
    prioridade: Number(prioridade),
    status: true
  };

  tarefas.push(novaTarefa);

  if (!salvarDados()) {
    tarefas.pop();
    proximoCodigo--;
    return false;
  }

  listarTarefas();
  atualizarIndicadores();

  return novaTarefa;
}


/* 5. LISTAGEM DE TAREFAS */

function listarTarefas() {
  return tarefas;
}


/* 6. BUSCA DE TAREFA POR CÓDIGO */

function buscarTarefa(codigo) {
  return tarefas.find(function(tarefa) {
    return tarefa.codigo === codigo;
  });
}


/* 7. CONCLUSÃO DE TAREFAS */

function concluirTarefa(codigo) {
  const tarefa = buscarTarefa(codigo);

  if (!tarefa) {
    mostrarNotificacao("Atividade não encontrada.", "erro");
    return false;
  }

  if (tarefa.status === false) {
    mostrarNotificacao("Esta atividade já foi concluída.", "erro");
    return false;
  }

  tarefa.status = false;

  if (!salvarDados()) {
    tarefa.status = true;
    return false;
  }

  listarTarefas();
  atualizarIndicadores();

  mostrarNotificacao("Atividade concluída com sucesso!");

  return true;
}


/* 8. ALTERAÇÃO DE PRIORIDADE */

function alterarPrioridade(codigo, novaPrioridade) {
  const tarefa = buscarTarefa(codigo);

  if (!tarefa) {
    mostrarNotificacao("Atividade não encontrada.", "erro");
    return false;
  }

  try {
    validarDadosDaTarefa(tarefa.titulo, novaPrioridade);

    const prioridadeAnterior = tarefa.prioridade;

    tarefa.prioridade = Number(novaPrioridade);

    if (!salvarDados()) {
      tarefa.prioridade = prioridadeAnterior;
      return false;
    }

    listarTarefas();
    atualizarIndicadores();

    mostrarNotificacao("Prioridade atualizada com sucesso!");

    return true;

  } catch (erro) {
    mostrarNotificacao(erro.message, "erro");
    return false;
  }
}


/* 9. FUNÇÕES AUXILIARES DA INTERFACE */

function escaparHTML(valor) {
  return String(valor).replace(/[&<>"']/g, function(caractere) {
    const entidades = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    };

    return entidades[caractere];
  });
}


function obterNomePrioridade(prioridade) {
  const nomes = {
    1: "Alta",
    2: "Média",
    3: "Baixa"
  };

  return nomes[prioridade] || "Indefinida";
}


function obterClassePrioridade(prioridade) {
  const classes = {
    1: "p1",
    2: "p2",
    3: "p3"
  };

  return classes[prioridade] || "p2";
}


function mostrarNotificacao(mensagem, tipo = "sucesso") {
  const notificacao = document.createElement("div");

  notificacao.className = tipo === "erro"
    ? "toast error"
    : "toast";

  notificacao.textContent = mensagem;

  toastContainer.appendChild(notificacao);

  setTimeout(function() {
    notificacao.remove();
  }, 3500);
}


/* 10. FILTROS E PESQUISA */

function obterTarefasFiltradas() {
  const busca = campoBusca.value.trim().toLowerCase();
  const statusSelecionado = filtroStatus.value;
  const prioridadeSelecionada = filtroPrioridade.value;

  return tarefas.filter(function(tarefa) {
    const correspondeBusca =
      tarefa.titulo.toLowerCase().includes(busca) ||
      tarefa.codigo.toLowerCase().includes(busca);

    const correspondeStatus =
      statusSelecionado === "todas" ||
      (statusSelecionado === "andamento" && tarefa.status === true) ||
      (statusSelecionado === "concluidas" && tarefa.status === false);

    const correspondePrioridade =
      prioridadeSelecionada === "todas" ||
      tarefa.prioridade === Number(prioridadeSelecionada);

    return correspondeBusca &&
      correspondeStatus &&
      correspondePrioridade;
  });
}


/* 11. RENDERIZAÇÃO DA LISTA */

function renderizarTarefas() {
  const tarefasFiltradas = obterTarefasFiltradas();

  contadorVisivel.textContent =
    `${tarefasFiltradas.length} registro(s)`;

  resultadoBusca.textContent =
    `Exibindo ${tarefasFiltradas.length} de ${tarefas.length} atividades`;

  if (tarefasFiltradas.length === 0) {
    listaTarefas.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">✦</div>
        <strong>Nenhuma atividade encontrada</strong>
        <p>Experimente alterar os filtros ou cadastrar uma nova tarefa.</p>
      </div>
    `;

    return;
  }

  listaTarefas.innerHTML = tarefasFiltradas.map(function(tarefa) {
    const tituloSeguro = escaparHTML(tarefa.titulo);
    const codigoSeguro = escaparHTML(tarefa.codigo);

    const statusClasse = tarefa.status ? "pending" : "done";
    const statusTexto = tarefa.status ? "Em andamento" : "Concluída";

    const prioridadeClasse = obterClassePrioridade(tarefa.prioridade);
    const prioridadeTexto = obterNomePrioridade(tarefa.prioridade);

    return `
      <article class="task-row ${tarefa.status ? "" : "completed"}">
        <div class="task-main">
          <div class="task-title-line">
            <span class="task-title">${tituloSeguro}</span>
            <span class="status-badge ${statusClasse}">
              ${statusTexto}
            </span>
          </div>

          <div class="task-meta">
            <span class="task-code">${codigoSeguro}</span>
            <span class="priority-badge ${prioridadeClasse}">
              Prioridade ${prioridadeTexto}
            </span>
          </div>
        </div>

        <div class="task-actions">
          <button
            type="button"
            class="action-button complete-action"
            data-acao="concluir"
            data-codigo="${codigoSeguro}"
            ${tarefa.status ? "" : "disabled"}
          >
            ${tarefa.status ? "Concluir" : "Concluída"}
          </button>

          <button
            type="button"
            class="action-button"
            data-acao="prioridade"
            data-codigo="${codigoSeguro}"
          >
            Prioridade
          </button>
        </div>
      </article>
    `;
  }).join("");
}


/* 12. ATUALIZAÇÃO DOS INDICADORES */

function atualizarIndicadores() {
  const total = tarefas.length;

  const pendentes = tarefas.filter(function(tarefa) {
    return tarefa.status === true;
  }).length;

  const concluidas = tarefas.filter(function(tarefa) {
    return tarefa.status === false;
  }).length;

  const prioritarias = tarefas.filter(function(tarefa) {
    return tarefa.prioridade === 1 && tarefa.status === true;
  }).length;

  totalTarefas.textContent = total;
  tarefasPendentes.textContent = pendentes;
  tarefasConcluidas.textContent = concluidas;
  tarefasPrioritarias.textContent = prioritarias;
}


/* 13. EVENTO DE CADASTRO */

formTarefa.addEventListener("submit", function(evento) {
  evento.preventDefault();

  const titulo = campoTitulo.value;
  const prioridade = campoPrioridade.value;

  try {
    const resultado = cadastrarTarefa(titulo, prioridade);

    if (resultado) {
      formTarefa.reset();
      campoPrioridade.value = "2";
      campoTitulo.focus();

      mostrarNotificacao("Nova atividade cadastrada com sucesso!");
    }

  } catch (erro) {
    mostrarNotificacao(erro.message, "erro");
    campoTitulo.focus();
  }
});


/* 14. EVENTOS DOS BOTÕES DA LISTA */

listaTarefas.addEventListener("click", function(evento) {
  const botao = evento.target.closest("button[data-acao]");

  if (!botao || botao.disabled) {
    return;
  }

  const codigo = botao.dataset.codigo;
  const acao = botao.dataset.acao;

  if (acao === "concluir") {
    concluirTarefa(codigo);
  }

  if (acao === "prioridade") {
    const tarefa = buscarTarefa(codigo);

    if (!tarefa) {
      mostrarNotificacao("Atividade não encontrada.", "erro");
      return;
    }

    const novaPrioridade = prompt(
      "Informe a nova prioridade:\n\n1 — Alta\n2 — Média\n3 — Baixa",
      String(tarefa.prioridade)
    );

    if (novaPrioridade === null) {
      return;
    }

    alterarPrioridade(codigo, novaPrioridade);
  }
});


/* 15. EVENTOS DOS FILTROS */

campoBusca.addEventListener("input", renderizarTarefas);
filtroStatus.addEventListener("change", renderizarTarefas);
filtroPrioridade.addEventListener("change", renderizarTarefas);


/* 16. MENU RESPONSIVO */

menuToggle.addEventListener("click", function() {
  sidebar.classList.toggle("open");
});

document.addEventListener("click", function(evento) {
  const clicouNoMenu = sidebar.contains(evento.target);
  const clicouNoBotao = menuToggle.contains(evento.target);

  if (
    window.innerWidth <= 850 &&
    !clicouNoMenu &&
    !clicouNoBotao
  ) {
    sidebar.classList.remove("open");
  }
});

document.querySelectorAll(".nav-item").forEach(function(link) {
  link.addEventListener("click", function() {
    document.querySelectorAll(".nav-item").forEach(function(item) {
      item.classList.remove("active");
    });

    link.classList.add("active");
    sidebar.classList.remove("open");
  });
});


/* 17. INICIALIZAÇÃO DO SISTEMA */

function iniciarSistema() {
  carregarDados();
  renderizarTarefas();
  atualizarIndicadores();
}

iniciarSistema();
