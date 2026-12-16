
const STORAGE_KEY = "gerenciador_tarefas";

let tarefas = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
let filtroAtual = "todas";
let buscaAtual = "";

const form = document.getElementById("taskForm");
const lista = document.getElementById("taskList");
const campoBusca = document.getElementById("searchInput");

function salvar() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tarefas));
}

function adicionarTarefa(event) {
    event.preventDefault();

    const titulo = document.getElementById("taskTitle").value.trim();
    const categoria = document.getElementById("taskCategory").value;
    const prioridade = document.getElementById("taskPriority").value;
    const prazo = document.getElementById("taskDate").value;

    if (!titulo) return;

    tarefas.push({
        id: Date.now(),
        titulo,
        categoria,
        prioridade,
        prazo,
        concluida: false
    });

    salvar();
    form.reset();
    renderizar();
}

function alternarTarefa(id) {
    tarefas = tarefas.map(tarefa =>
        tarefa.id === id
            ? { ...tarefa, concluida: !tarefa.concluida }
            : tarefa
    );

    salvar();
    renderizar();
}

function excluirTarefa(id) {
    if (!confirm("Deseja excluir esta tarefa?")) return;

    tarefas = tarefas.filter(tarefa => tarefa.id !== id);
    salvar();
    renderizar();
}

function editarTarefa(id) {
    const tarefa = tarefas.find(t => t.id === id);
    if (!tarefa) return;

    const novoTitulo = prompt("Editar tarefa:", tarefa.titulo);
    if (novoTitulo === null || !novoTitulo.trim()) return;

    tarefa.titulo = novoTitulo.trim();
    salvar();
    renderizar();
}

function filtrar(filtro) {
    filtroAtual = filtro;
    renderizar();
}

function renderizar() {
    if (!lista) return;

    const filtradas = tarefas.filter(tarefa => {
        const combinaBusca = tarefa.titulo
            .toLowerCase()
            .includes(buscaAtual.toLowerCase());

        const combinaFiltro =
            filtroAtual === "todas" ||
            (filtroAtual === "pendentes" && !tarefa.concluida) ||
            (filtroAtual === "concluidas" && tarefa.concluida);

        return combinaBusca && combinaFiltro;
    });

    lista.innerHTML = "";

    if (filtradas.length === 0) {
        lista.innerHTML = '<p class="empty-message">Nenhuma tarefa encontrada.</p>';
    }

    filtradas.forEach(tarefa => {
        const item = document.createElement("div");
        item.className = `task-item ${tarefa.concluida ? "completed" : ""}`;

        const prazo = tarefa.prazo
            ? new Date(tarefa.prazo + "T00:00:00").toLocaleDateString("pt-BR")
            : "Sem prazo";

        item.innerHTML = `
            <div class="task-info">
                <input type="checkbox" ${tarefa.concluida ? "checked" : ""}
                    onchange="alternarTarefa(${tarefa.id})">

                <div>
                    <h3></h3>
                    <span>${tarefa.categoria || "Geral"} • ${prazo}</span>
                    <span class="priority ${tarefa.prioridade}">
                        ${tarefa.prioridade || "normal"}
                    </span>
                </div>
            </div>

            <div class="task-actions">
                <button onclick="editarTarefa(${tarefa.id})">Editar</button>
                <button onclick="excluirTarefa(${tarefa.id})">Excluir</button>
            </div>
        `;

        item.querySelector("h3").textContent = tarefa.titulo;
        lista.appendChild(item);
    });

    atualizarResumo();
}

function atualizarResumo() {
    const total = tarefas.length;
    const concluidas = tarefas.filter(t => t.concluida).length;
    const pendentes = total - concluidas;
    const porcentagem = total ? Math.round((concluidas / total) * 100) : 0;

    const totalEl = document.getElementById("totalTasks");
    const pendentesEl = document.getElementById("pendingTasks");
    const concluidasEl = document.getElementById("completedTasks");
    const progressoEl = document.getElementById("progress");

    if (totalEl) totalEl.textContent = total;
    if (pendentesEl) pendentesEl.textContent = pendentes;
    if (concluidasEl) concluidasEl.textContent = concluidas;
    if (progressoEl) progressoEl.style.width = porcentagem + "%";

    const textoProgresso = document.getElementById("progressText");
    if (textoProgresso) textoProgresso.textContent = porcentagem + "% concluído";
}

if (form) {
    form.addEventListener("submit", adicionarTarefa);
}

if (campoBusca) {
    campoBusca.addEventListener("input", event => {
        buscaAtual = event.target.value;
        renderizar();
    });
}

renderizar();
