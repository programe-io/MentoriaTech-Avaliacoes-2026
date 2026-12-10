const CHAVE = "tarefas";
const ORDEM = ["fazer", "fazendo", "feito"]; // ordem das colunas

const $ = (seletor) => document.querySelector(seletor);

// Carrega os dados salvos no navegador
let tarefas = JSON.parse(localStorage.getItem(CHAVE)) || [];
let excluida = null; // guarda a última tarefa apagada
let tempoAviso;

function salvar() {
  localStorage.setItem(CHAVE, JSON.stringify(tarefas));
}

// Data de hoje no formato AAAA-MM-DD, no horário local
function hoje() {
  const d = new Date();
  const mes = String(d.getMonth() + 1).padStart(2, "0");
  const dia = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${mes}-${dia}`;
}

// Monta o cartão de uma tarefa
function criarCartao(tarefa) {
  const li = document.createElement("li");
  li.className = `tarefa ${tarefa.prioridade}`;
  li.draggable = true;
  li.dataset.id = tarefa.id;

  const titulo = document.createElement("p");
  titulo.textContent = tarefa.titulo;

  const info = document.createElement("small");
  const nomes = { baixa: "Baixa", media: "Média", alta: "Alta" };
  info.textContent = `Prioridade: ${nomes[tarefa.prioridade]}`;

  if (tarefa.prazo) {
    const data = tarefa.prazo.split("-").reverse().join("/");
    info.textContent += ` • 📅 ${data}`;

    if (tarefa.prazo < hoje() && tarefa.status !== "feito") {
      info.textContent += " (atrasada)";
      info.className = "atrasada";
    }
  }

  const acoes = document.createElement("div");
  acoes.className = "acoes";

  // As setas permitem mover as tarefas também no celular
  const botoes = [
    ["◀", "voltar", "Voltar etapa"],
    ["▶", "avancar", "Avançar etapa"],
    ["✏️", "editar", "Editar"],
    ["🗑️", "excluir", "Excluir"]
  ];

  botoes.forEach(([icone, acao, dica]) => {
    const botao = document.createElement("button");
    botao.textContent = icone;
    botao.dataset.acao = acao;
    botao.title = dica;
    acoes.append(botao);
  });

  li.append(titulo, info, acoes);

  li.addEventListener("dragstart", (e) => {
    e.dataTransfer.setData("text/plain", tarefa.id);
    li.classList.add("arrastando");
  });
  li.addEventListener("dragend", () => li.classList.remove("arrastando"));

  return li;
}

// Atualiza o quadro na tela
function renderizar() {
  const busca = $("#busca").value.trim().toLowerCase();
  const prioridade = $("#filtro-prioridade").value;

  document.querySelectorAll(".coluna").forEach((coluna) => {
    const lista = coluna.querySelector("ul");
    const itens = tarefas.filter((t) =>
      t.status === coluna.dataset.status &&
      t.titulo.toLowerCase().includes(busca) &&
      (!prioridade || t.prioridade === prioridade)
    );

    lista.innerHTML = "";
    itens.forEach((t) => lista.append(criarCartao(t)));
    coluna.querySelector(".contador").textContent = itens.length;
  });

  const feitas = tarefas.filter((t) => t.status === "feito").length;
  const porcento = tarefas.length ? Math.round((feitas / tarefas.length) * 100) : 0;
  $("#texto-progresso").textContent =
    `${feitas} de ${tarefas.length} concluídas (${porcento}%)`;
  $("#preenchimento").style.width = `${porcento}%`;
}

// Muda a tarefa de coluna
function mover(id, novoStatus) {
  const tarefa = tarefas.find((t) => t.id === id);
  if (!tarefa || tarefa.status === novoStatus) return;

  tarefa.status = novoStatus;
  if (novoStatus === "feito") comemorar();

  salvar();
  renderizar();
}

function comemorar() {
  for (let i = 0; i < 15; i++) {
    const emoji = document.createElement("span");
    emoji.className = "comemoracao";
    emoji.textContent = "🎉";
    emoji.style.left = `${Math.random() * 95}vw`;
    emoji.style.animationDelay = `${Math.random() * 0.5}s`;
    document.body.append(emoji);
    setTimeout(() => emoji.remove(), 2200);
  }
}

// Nova tarefa
$("#formulario").addEventListener("submit", (e) => {
  e.preventDefault();
  const titulo = $("#titulo").value.trim();
  if (!titulo) return;

  tarefas.push({
    id: Date.now(),
    titulo,
    prioridade: $("#prioridade").value,
    prazo: $("#prazo").value,
    status: "fazer"
  });

  salvar();
  e.target.reset();
  renderizar();
});

// Botões dos cartões
$(".quadro").addEventListener("click", (e) => {
  const botao = e.target.closest("button");
  if (!botao) return;

  const id = Number(botao.closest(".tarefa").dataset.id);
  const indice = tarefas.findIndex((t) => t.id === id);
  const tarefa = tarefas[indice];
  const posicao = ORDEM.indexOf(tarefa.status);
  const acao = botao.dataset.acao;

  if (acao === "voltar" && posicao > 0) mover(id, ORDEM[posicao - 1]);
  if (acao === "avancar" && posicao < 2) mover(id, ORDEM[posicao + 1]);

  if (acao === "editar") {
    const novo = prompt("Editar tarefa:", tarefa.titulo);
    if (novo && novo.trim()) {
      tarefa.titulo = novo.trim();
      salvar();
      renderizar();
    }
  }

  if (acao === "excluir") {
    excluida = { tarefa, indice };
    tarefas.splice(indice, 1);
    salvar();
    renderizar();

    $("#texto-aviso").textContent = "Tarefa excluída";
    $("#aviso").classList.add("visivel");
    clearTimeout(tempoAviso);
    tempoAviso = setTimeout(() => $("#aviso").classList.remove("visivel"), 5000);
  }
});

// Recupera a tarefa apagada
$("#btn-desfazer").addEventListener("click", () => {
  if (!excluida) return;
  tarefas.splice(excluida.indice, 0, excluida.tarefa);
  excluida = null;
  $("#aviso").classList.remove("visivel");
  salvar();
  renderizar();
});

// Arrastar e soltar nas colunas
document.querySelectorAll(".coluna").forEach((coluna) => {
  coluna.addEventListener("dragover", (e) => {
    e.preventDefault(); // permite soltar aqui
    coluna.classList.add("sobre");
  });

  coluna.addEventListener("dragleave", (e) => {
    if (!coluna.contains(e.relatedTarget)) coluna.classList.remove("sobre");
  });

  coluna.addEventListener("drop", (e) => {
    e.preventDefault();
    coluna.classList.remove("sobre");
    mover(Number(e.dataTransfer.getData("text/plain")), coluna.dataset.status);
  });
});

// Tema claro e escuro
function aplicarTema(escuro) {
  document.body.classList.toggle("escuro", escuro);
  $("#btn-tema").textContent = escuro ? "☀️" : "🌙";
}

$("#btn-tema").addEventListener("click", () => {
  const escuro = !document.body.classList.contains("escuro");
  localStorage.setItem("tema", escuro ? "escuro" : "claro");
  aplicarTema(escuro);
});

$("#busca").addEventListener("input", renderizar);
$("#filtro-prioridade").addEventListener("change", renderizar);

aplicarTema(localStorage.getItem("tema") === "escuro");
renderizar();