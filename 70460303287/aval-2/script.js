// Tarefas iniciais de exemplo
const tarefasIniciais = [
  { id: 1, titulo: "Resolver lista de equações do 2º grau", materia: "Matemática", prioridade: "Alta", prazo: "2026-12-05", concluida: false },
  { id: 2, titulo: "Resumo sobre Revolução Industrial", materia: "História", prioridade: "Média", prazo: "2026-12-08", concluida: false },
  { id: 3, titulo: "Leitura do livro paradidático", materia: "Português", prioridade: "Baixa", prazo: "2026-12-01", concluida: true }
];

let tarefas = JSON.parse(localStorage.getItem("tarefasEscolares")) || tarefasIniciais;
let filtroAtual = "todas";

const form = document.getElementById("form-tarefa");
const listaTarefas = document.getElementById("lista-tarefas");
const botoesFiltro = document.querySelectorAll(".btn-filtro");

// Salvar e atualizar interface
function salvarERenderizar() {
  localStorage.setItem("tarefasEscolares", JSON.stringify(tarefas));
  renderizarTarefas();
  atualizarResumo();
}

// Formatar data YYYY-MM-DD para DD/MM/YYYY
function formatarData(dataISO) {
  if (!dataISO) return "";
  const [ano, mes, dia] = dataISO.split("-");
  return `${dia}/${mes}/${ano}`;
}

// Atualizar contadores do topo
function atualizarResumo() {
  const total = tarefas.length;
  const concluidas = tarefas.filter(t => t.concluida).length;
  const pendentes = total - concluidas;

  document.getElementById("total-tarefas").textContent = total;
  document.getElementById("tarefas-pendentes").textContent = pendentes;
  document.getElementById("tarefas-concluidas").textContent = concluidas;
}

// Renderizar tarefas na tela
function renderizarTarefas() {
  listaTarefas.innerHTML = "";

  const tarefasFiltradas = tarefas.filter(tarefa => {
    if (filtroAtual === "pendentes") return !tarefa.concluida;
    if (filtroAtual === "concluidas") return tarefa.concluida;
    return true;
  });

  if (tarefasFiltradas.length === 0) {
    listaTarefas.innerHTML = '<li class="vazio">Nenhuma tarefa encontrada neste filtro.</li>';
    return;
  }

  tarefasFiltradas.forEach(tarefa => {
    const li = document.createElement("li");
    li.className = `tarefa-item ${tarefa.concluida ? "concluida" : ""}`;

    li.innerHTML = `
      <div class="tarefa-info">
        <input type="checkbox" ${tarefa.concluida ? "checked" : ""} onchange="alternarStatus(${tarefa.id})">
        <div class="tarefa-detalhes">
          <span class="tarefa-titulo">${tarefa.titulo}</span>
          <div class="tarefa-meta">
            <span class="badge materia-badge">${tarefa.materia}</span>
            <span class="badge prio-${tarefa.prioridade}">${tarefa.prioridade}</span>
            <span>📅 Entrega: ${formatarData(tarefa.prazo)}</span>
          </div>
        </div>
      </div>
      <button class="btn-excluir" onclick="excluirTarefa(${tarefa.id})" title="Excluir tarefa">Excluir</button>
    `;

    listaTarefas.appendChild(li);
  });
}

// Adicionar nova tarefa
form.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const titulo = document.getElementById("titulo").value.trim();
  const materia = document.getElementById("materia").value;
  const prioridade = document.getElementById("prioridade").value;
  const prazo = document.getElementById("prazo").value;

  const novaTarefa = {
    id: Date.now(),
    titulo,
    materia,
    prioridade,
    prazo,
    concluida: false
  };

  tarefas.unshift(novaTarefa);
  form.reset();
  salvarERenderizar();
});

// Marcar ou desmarcar como concluída
function alternarStatus(id) {
  const tarefa = tarefas.find(t => t.id === id);
  if (tarefa) {
    tarefa.concluida = !tarefa.concluida;
    salvarERenderizar();
  }
}

// Excluir tarefa
function excluirTarefa(id) {
  tarefas = tarefas.filter(t => t.id !== id);
  salvarERenderizar();
}

// Trocar filtro ativo
botoesFiltro.forEach(botao => {
  botao.addEventListener("click", () => {
    botoesFiltro.forEach(b => b.classList.remove("ativo"));
    botao.classList.add("ativo");
    filtroAtual = botao.dataset.filtro;
    renderizarTarefas();
  });
});

// Inicializar
salvarERenderizar();
