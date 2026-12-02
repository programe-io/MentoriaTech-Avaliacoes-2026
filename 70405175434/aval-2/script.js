let tarefas = [
  { id: 1, texto: "Revisar código HTML e CSS", prioridade: "alta", concluida: true \},
  { id: 2, texto: "Testar funcionalidades em JavaScript", prioridade: "media", concluida: false \},
  { id: 3, texto: "Enviar avaliação para o professor", prioridade: "alta", concluida: false \}
];

let filtroAtual = "todas";

const formTarefa = document.getElementById("form-tarefa");
const inputTarefa = document.getElementById("input-tarefa");
const selectPrioridade = document.getElementById("select-prioridade");
const listaTarefas = document.getElementById("lista-tarefas");
const contadorEl = document.getElementById("contador");
const botoesFiltro = document.querySelectorAll(".btn-filtro");

// Renderiza as tarefas na tela de acordo com o filtro selecionado
function renderizarTarefas() {
  listaTarefas.innerHTML = "";

  const tarefasFiltradas = tarefas.filter((tarefa) => {
    if (filtroAtual === "pendentes") return !tarefa.concluida;
    if (filtroAtual === "concluidas") return tarefa.concluida;
    return true;
  \});

  tarefasFiltradas.forEach((tarefa) => {
    const li = document.createElement("li");
    li.className = `tarefa-item prioridade-\${tarefa.prioridade\} \${tarefa.concluida ? "concluida" : ""\}`;

    li.innerHTML = `
      <div class="tarefa-info" onclick="alternarConclusao(\${tarefa.id\})">
        <input type="checkbox" \${tarefa.concluida ? "checked" : ""\}>
        <span class="texto-tarefa">\${tarefa.texto\}</span>
        <span class="badge">\${tarefa.prioridade\}</span>
      </div>
      <button class="btn-excluir" onclick="removerTarefa(\${tarefa.id\})">Excluir</button>
    `;

    listaTarefas.appendChild(li);
  \});

  atualizarContador();
\}

// Atualiza a contagem de tarefas pendentes
function atualizarContador() {
  const pendentes = tarefas.filter((t) => !t.concluida).length;
  contadorEl.textContent = `\${pendentes\} \${pendentes === 1 ? "tarefa pendente" : "tarefas pendentes"\}`;
\}

// Adiciona uma nova tarefa
formTarefa.addEventListener("submit", function (event) {
  event.preventDefault();

  const texto = inputTarefa.value.trim();
  if (!texto) return;

  tarefas.push({
    id: Date.now(),
    texto: texto,
    prioridade: selectPrioridade.value,
    concluida: false
  \});

  inputTarefa.value = "";
  renderizarTarefas();
\});

// Marca ou desmarca tarefa como concluída
function alternarConclusao(id) {
  const tarefa = tarefas.find((t) => t.id === id);
  if (tarefa) {
    tarefa.concluida = !tarefa.concluida;
    renderizarTarefas();
  \}
\}

// Exclui uma tarefa
function removerTarefa(id) {
  tarefas = tarefas.filter((t) => t.id !== id);
  renderizarTarefas();
\}

// Configura os botões de filtro
botoesFiltro.forEach((botao) => {
  botao.addEventListener("click", () => {
    botoesFiltro.forEach((b) => b.classList.remove("ativo"));
    botao.classList.add("ativo");
    filtroAtual = botao.dataset.filtro;
    renderizarTarefas();
  \});
\});
$0