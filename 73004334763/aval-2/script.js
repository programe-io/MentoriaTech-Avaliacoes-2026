/* ===== Regras de negócio ===== */
let tarefas = [];

function validarTitulo(titulo) {
  if (titulo.length < 5) {
    throw new Error("O título deve ter, no mínimo, 5 caracteres");
  }
}

function validarPrioridade(prioridade) {
  if (!Number.isInteger(prioridade) || prioridade < 1 || prioridade > 3) {
    throw new Error("A prioridade deve ser um valor entre 1 (alta) e 3 (baixa)");
  }
}

function cadastrarTarefa(titulo, prioridade) {
  validarTitulo(titulo);
  validarPrioridade(prioridade);
  const novaTarefa = {
    codigo: tarefas.length + 1,
    titulo: titulo,
    prioridade: prioridade,
    concluida: false
  };
  tarefas.push(novaTarefa);
  return novaTarefa;
}

function listarTarefas() {
  console.log(tarefas);
}

const buscarTarefa = (codigo) => tarefas.find((t) => t.codigo === codigo);

function concluirTarefa(codigo) {
  const tarefa = buscarTarefa(codigo);
  if (!tarefa) {
    throw new Error("Tarefa não encontrada");
  }
  tarefa.concluida = true;
}

function alterarPrioridade(codigo, novaPrioridade) {
  validarPrioridade(novaPrioridade);
  const tarefa = buscarTarefa(codigo);
  if (!tarefa) {
    throw new Error("Tarefa não encontrada");
  }
  tarefa.prioridade = novaPrioridade;
}

function nomePrioridade(p) {
  switch (p) {
    case 1: return "Alta";
    case 2: return "Média";
    case 3: return "Baixa";
    default: return "Indefinida";
  }
}

/* ===== Interface ===== */
const $ = (id) => document.getElementById(id);
const KEY = "tarefas-lista";
let filtro = "todas";

function salvar() { try { localStorage.setItem(KEY, JSON.stringify(tarefas)); } catch (e) {} }
function carregar() {
  try {
    const dados = JSON.parse(localStorage.getItem(KEY));
    if (Array.isArray(dados)) { tarefas = dados; return; }
  } catch (e) {}
  cadastrarTarefa("Estudar arrays e objetos", 1);
  cadastrarTarefa("Resolver exercícios de repetição", 2);
  cadastrarTarefa("Organizar anotações da revisão", 3);
}

function mostrar(texto, tipo) {
  const m = $("msg");
  m.textContent = texto;
  m.className = tipo;
  clearTimeout(mostrar.t);
  mostrar.t = setTimeout(() => { m.className = ""; }, 5000);
}

function executar(acao, sucesso) {
  try {
    acao();
    salvar();
    render();
    mostrar(sucesso, "ok");
    return true;
  } catch (e) {
    mostrar(e.message, "err");
    render();
    return false;
  }
}

function render() {
  const ul = $("lista");
  ul.textContent = "";
  const visiveis = tarefas.filter((t) =>
    filtro === "todas" || (filtro === "concluidas" ? t.concluida : !t.concluida)
  );
  const pend = tarefas.filter((t) => !t.concluida).length;
  $("count").textContent = `${tarefas.length} tarefa(s) no total, ${pend} pendente(s).`;

  if (visiveis.length === 0) {
    const li = document.createElement("li");
    li.className = "empty";
    li.style.display = "block";
    li.textContent = tarefas.length === 0
      ? "Nenhuma tarefa cadastrada. Use o formulário acima para criar a primeira."
      : "Nenhuma tarefa neste filtro.";
    ul.appendChild(li);
    return;
  }

  visiveis.forEach((t) => {
    const li = document.createElement("li");
    if (t.concluida) li.className = "feita";

    const cod = document.createElement("span");
    cod.className = "cod";
    cod.textContent = "#" + t.codigo;

    const tit = document.createElement("span");
    tit.className = "titulo";
    tit.textContent = t.titulo;

    const tag = document.createElement("span");
    tag.className = "tag p" + t.prioridade;
    tag.textContent = `Prioridade ${nomePrioridade(t.prioridade).toLowerCase()}`;

    const acts = document.createElement("div");
    acts.className = "acts";

    const sel = document.createElement("select");
    sel.setAttribute("aria-label", `Alterar prioridade da tarefa ${t.codigo}`);
    [1, 2, 3].forEach((p) => {
      const o = document.createElement("option");
      o.value = p;
      o.textContent = `${p} – ${nomePrioridade(p)}`;
      if (p === t.prioridade) o.selected = true;
      sel.appendChild(o);
    });
    sel.addEventListener("change", () =>
      executar(() => alterarPrioridade(t.codigo, Number(sel.value)),
        `Prioridade da tarefa ${t.codigo} alterada para ${nomePrioridade(Number(sel.value)).toLowerCase()}.`)
    );
    acts.appendChild(sel);

    if (t.concluida) {
      const ok = document.createElement("span");
      ok.className = "feito-txt";
      ok.textContent = "Concluída";
      acts.appendChild(ok);
    } else {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = "Concluir";
      b.addEventListener("click", () =>
        executar(() => concluirTarefa(t.codigo), `Tarefa ${t.codigo} marcada como concluída.`)
      );
      acts.appendChild(b);
    }

    li.append(cod, tit, tag, acts);
    ul.appendChild(li);
  });
}

$("fCad").addEventListener("submit", (ev) => {
  ev.preventDefault();
  const titulo = $("titulo").value.trim();
  const prio = Number($("prioridade").value);
  if (executar(() => cadastrarTarefa(titulo, prio), `Tarefa cadastrada com o código ${tarefas.length + 1}.`)) {
    $("titulo").value = "";
    $("titulo").focus();
  }
});

document.querySelectorAll(".filters button").forEach((b) => {
  b.addEventListener("click", () => {
    filtro = b.dataset.f;
    document.querySelectorAll(".filters button").forEach((x) =>
      x.setAttribute("aria-pressed", String(x === b)));
    render();
  });
});

$("btnConsole").addEventListener("click", () => {
  listarTarefas();
  mostrar("Lista enviada ao console do navegador (F12).", "ok");
});

carregar();
render();
