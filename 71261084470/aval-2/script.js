
// ========================================
// ELEMENTOS DO SISTEMA
// ========================================

const taskForm = document.getElementById("taskForm");
const editForm = document.getElementById("editForm");

const taskTable = document.getElementById("taskTable");

const searchInput = document.getElementById("searchInput");
const statusFilter = document.getElementById("statusFilter");
const priorityFilter = document.getElementById("priorityFilter");

const editModal = document.getElementById("editModal");
const toast = document.getElementById("toast");

// ========================================
// CARREGAR TAREFAS SALVAS
// ========================================

let tasks = [];

try {
    const savedTasks = JSON.parse(
        localStorage.getItem("taskFlowTasks")
    );

    if (Array.isArray(savedTasks)) {
        tasks = savedTasks.filter(task =>
            task &&
            Number.isSafeInteger(task.id) &&
            typeof task.title === "string" &&
            typeof task.priority === "string" &&
            typeof task.completed === "boolean"
        );
    }

} catch (error) {
    tasks = [];
}

// ========================================
// DATA ATUAL
// ========================================

document.getElementById("currentDate").textContent =
    new Date().toLocaleDateString("pt-BR", {
        day: "2-digit",
        month: "long",
        year: "numeric"
    });

// ========================================
// FUNÇÕES AUXILIARES
// ========================================

function saveTasks() {
    localStorage.setItem(
        "taskFlowTasks",
        JSON.stringify(tasks)
    );
}

function generateId() {

    const highestId = tasks.reduce(
        (max, task) => Math.max(max, task.id),
        0
    );

    return highestId + 1;
}

function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);

}

function showToast(message) {

    toast.textContent = message;

    toast.classList.add("show");

    clearTimeout(window.toastTimer);

    window.toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 3000);

}

function formatDate(date) {

    if (!date) {
        return "Sem prazo";
    }

    const [year, month, day] = date.split("-");

    return `${day}/${month}/${year}`;

}

function getToday() {

    const now = new Date();

    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;

}

// ========================================
// PRIORIDADES
// ========================================

function getPriority(priority) {

    const priorities = {

        alta: {
            text: "Alta",
            class: "priority-high"
        },

        media: {
            text: "Média",
            class: "priority-medium"
        },

        baixa: {
            text: "Baixa",
            class: "priority-low"
        }

    };

    return priorities[priority] || priorities.media;

}

// ========================================
// STATUS DA TAREFA
// ========================================

function getStatus(task) {

    if (task.completed) {

        return {
            text: "Concluída",
            class: "status-completed"
        };

    }

    if (task.date && task.date < getToday()) {

        return {
            text: "Atrasada",
            class: "status-overdue"
        };

    }

    return {
        text: "Pendente",
        class: "status-pending"
    };

}

// ========================================
// CADASTRAR NOVA TAREFA
// ========================================

taskForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const title = document
        .getElementById("taskTitle")
        .value.trim();

    const priority = document
        .getElementById("taskPriority")
        .value;

    const date = document
        .getElementById("taskDate")
        .value;

    const description = document
        .getElementById("taskDescription")
        .value.trim();

    if (!title) {

        showToast("Informe o título da tarefa!");

        return;

    }

    if (!["alta", "media", "baixa"].includes(priority)) {

        showToast("Selecione uma prioridade válida!");

        return;

    }

    if (date && date < getToday()) {

        showToast("O prazo não pode ser uma data passada!");

        return;

    }

    const newTask = {

        id: generateId(),

        title: title,

        description: description,

        priority: priority,

        date: date,

        completed: false

    };

    tasks.push(newTask);

    saveTasks();

    renderTasks();

    taskForm.reset();

    showToast("Tarefa cadastrada com sucesso!");

});

// ========================================
// EXIBIR TAREFAS
// ========================================

function renderTasks() {

    taskTable.innerHTML = "";

    const search = searchInput.value
        .trim()
        .toLowerCase();

    const status = statusFilter.value;

    const priority = priorityFilter.value;

    const filteredTasks = tasks.filter(task => {

        const matchesSearch =
            task.title.toLowerCase().includes(search) ||
            String(task.id).includes(search) ||
            (task.description || "").toLowerCase().includes(search);

        const matchesStatus =
            status === "all" ||
            (status === "pending" && !task.completed) ||
            (status === "completed" && task.completed);

        const matchesPriority =
            priority === "all" ||
            task.priority === priority;

        return matchesSearch && matchesStatus && matchesPriority;

    });

    // Ordenar por prioridade e prazo

    const priorityOrder = {
        alta: 1,
        media: 2,
        baixa: 3
    };

    filteredTasks.sort((a, b) => {

        const difference =
            priorityOrder[a.priority] -
            priorityOrder[b.priority];

        if (difference !== 0) {
            return difference;
        }

        if (a.date && b.date) {
            return a.date.localeCompare(b.date);
        }

        if (a.date) return -1;

        if (b.date) return 1;

        return b.id - a.id;

    });

    // Criar linhas da tabela

    filteredTasks.forEach(task => {

        const priorityInfo = getPriority(task.priority);

        const statusInfo = getStatus(task);

        const row = document.createElement("tr");

        row.innerHTML = `

            <td>
                <span class="task-code">
                    #${String(task.id).padStart(4, "0")}
                </span>
            </td>

            <td>
                <div class="task-name ${task.completed ? "completed-name" : ""}">
                    ${escapeHTML(task.title)}
                </div>

                ${task.description ? `
                    <div class="task-description">
                        ${escapeHTML(task.description)}
                    </div>
                ` : ""}
            </td>

            <td>
                <span class="priority-badge ${priorityInfo.class}">
                    ${priorityInfo.text}
                </span>
            </td>

            <td>${formatDate(task.date)}</td>

            <td>
                <span class="status-badge ${statusInfo.class}">
                    ${statusInfo.text}
                </span>
            </td>

            <td>

                <div class="actions">

                    <button
                        class="action-button complete-button"
                        onclick="toggleTask(${task.id})"
                        title="${task.completed ? "Reabrir tarefa" : "Concluir tarefa"}"
                        aria-label="${task.completed ? "Reabrir tarefa" : "Concluir tarefa"}"
                    >
                        ${task.completed ? "↶" : "✓"}
                    </button>

                    <button
                        class="action-button edit-button"
                        onclick="editTask(${task.id})"
                        title="Editar tarefa"
                        aria-label="Editar tarefa"
                    >
                        ✎
                    </button>

                    <button
                        class="action-button delete-button"
                        onclick="deleteTask(${task.id})"
                        title="Excluir tarefa"
                        aria-label="Excluir tarefa"
                    >
                        ✕
                    </button>

                </div>

            </td>

        `;

        taskTable.appendChild(row);

    });

    // Estado vazio

    const emptyState = document.getElementById("emptyState");

    if (filteredTasks.length === 0) {
        emptyState.style.display = "block";
    } else {
        emptyState.style.display = "none";
    }

    // Informações da tabela

    document.getElementById("tableInfo").textContent =
        `Exibindo ${filteredTasks.length} de ${tasks.length} tarefas`;

    document.getElementById("taskCounter").textContent =
        `${tasks.length} ${tasks.length === 1 ? "tarefa" : "tarefas"}`;

    updateDashboard();

}

// ========================================
// ATUALIZAR INDICADORES
// ========================================

function updateDashboard() {

    const total = tasks.length;

    const completed = tasks.filter(
        task => task.completed
    ).length;

    const pending = total - completed;

    const highPriority = tasks.filter(
        task => task.priority === "alta" && !task.completed
    ).length;

    document.getElementById("totalTasks").textContent =
        total;

    document.getElementById("pendingTasks").textContent =
        pending;

    document.getElementById("completedTasks").textContent =
        completed;

    document.getElementById("highPriority").textContent =
        highPriority;

    // Calcular porcentagem de conclusão

    const percentage = total === 0
        ? 0
        : Math.round((completed / total) * 100);

    document.getElementById("progressPercentage").textContent =
        percentage + "%";

    document.getElementById("progressFill").style.width =
        percentage + "%";

    document.getElementById("progressText").textContent =
        total === 0
            ? "Nenhuma tarefa cadastrada"
            : `${completed} tarefas concluídas`;

    document.getElementById("progressCount").textContent =
        `${completed} de ${total} tarefas`;

}

// ========================================
// CONCLUIR OU REABRIR TAREFA
// ========================================

function toggleTask(id) {

    const task = tasks.find(
        task => task.id === id
    );

    if (!task) {

        showToast("Tarefa não encontrada!");

        return;

    }

    task.completed = !task.completed;

    saveTasks();

    renderTasks();

    showToast(
        task.completed
            ? "Tarefa concluída com sucesso!"
            : "Tarefa reaberta!"
    );

}

// ========================================
// EDITAR TAREFA
// ========================================

function editTask(id) {

    const task = tasks.find(
        task => task.id === id
    );

    if (!task) {

        showToast("Tarefa não encontrada!");

        return;

    }

    document.getElementById("editId").value =
        task.id;

    document.getElementById("editTitle").value =
        task.title;

    document.getElementById("editDescription").value =
        task.description || "";

    document.getElementById("editPriority").value =
        task.priority;

    document.getElementById("editDate").value =
        task.date || "";

    editModal.classList.add("show");

}

// ========================================
// SALVAR EDIÇÃO
// ========================================

editForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const id = Number(
        document.getElementById("editId").value
    );

    const title = document
        .getElementById("editTitle")
        .value.trim();

    const description = document
        .getElementById("editDescription")
        .value.trim();

    const priority = document
        .getElementById("editPriority")
        .value;

    const date = document
        .getElementById("editDate")
        .value;

    if (!title) {

        showToast("Informe o título da tarefa!");

        return;

    }

    if (!["alta", "media", "baixa"].includes(priority)) {

        showToast("Selecione uma prioridade válida!");

        return;

    }

    const task = tasks.find(
        task => task.id === id
    );

    if (!task) {

        showToast("Tarefa não encontrada!");

        return;

    }

    task.title = title;

    task.description = description;

    task.priority = priority;

    task.date = date;

    saveTasks();

    renderTasks();

    closeModal();

    showToast("Tarefa atualizada com sucesso!");

});

// ========================================
// FECHAR MODAL
// ========================================

function closeModal() {

    editModal.classList.remove("show");

}

editModal.addEventListener("click", function(event) {

    if (event.target === editModal) {
        closeModal();
    }

});

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        closeModal();
    }

});

// ========================================
// EXCLUIR TAREFA
// ========================================

function deleteTask(id) {

    const task = tasks.find(
        task => task.id === id
    );

    if (!task) {

        showToast("Tarefa não encontrada!");

        return;

    }

    const confirmation = confirm(
        `Deseja realmente excluir a tarefa "${task.title}"?`
    );

    if (!confirmation) {
        return;
    }

    tasks = tasks.filter(
        task => task.id !== id
    );

    saveTasks();

    renderTasks();

    showToast("Tarefa excluída com sucesso!");

}

// ========================================
// PESQUISA E FILTROS
// ========================================

searchInput.addEventListener("input", renderTasks);

statusFilter.addEventListener("change", renderTasks);

priorityFilter.addEventListener("change", renderTasks);

// ========================================
// FILTROS RÁPIDOS DO MENU
// ========================================

function setQuickFilter(filter) {

    statusFilter.value = filter;

    renderTasks();

}

// ========================================
// BOTÃO NOVA TAREFA
// ========================================

function scrollToForm() {

    document.getElementById("cadastro").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

    setTimeout(() => {

        document.getElementById("taskTitle").focus();

    }, 500);

}

// ========================================
// INICIALIZAÇÃO
// ========================================

renderTasks();
