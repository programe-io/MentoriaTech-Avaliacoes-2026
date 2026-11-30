
// ==========================================
// TASKFLOW - GERENCIADOR DE TAREFAS
// ==========================================

// ELEMENTOS DO HTML
const taskForm = document.getElementById("taskForm");
const taskList = document.getElementById("taskList");
const emptyState = document.getElementById("emptyState");

const searchTask = document.getElementById("searchTask");
const priorityFilter = document.getElementById("priorityFilter");

const openFormButton = document.getElementById("openFormButton");
const cancelFormButton = document.getElementById("cancelFormButton");

const mobileMenu = document.getElementById("mobileMenu");
const sidebar = document.getElementById("sidebar");

const themeButton = document.getElementById("themeButton");

// ==========================================
// ARMAZENAMENTO LOCAL
// ==========================================

function loadTasks() {
    try {
        const saved = JSON.parse(
            localStorage.getItem("taskflow_tasks")
        );

        if (!Array.isArray(saved)) return [];

        return saved.filter(task =>
            task &&
            typeof task.id === "string" &&
            typeof task.title === "string" &&
            typeof task.completed === "boolean" &&
            ["Baixa", "Média", "Alta"].includes(task.priority) &&
            ["Pessoal", "Estudos", "Trabalho", "Projetos", "Outros"]
                .includes(task.category)
        );

    } catch (error) {
        console.error("Erro ao carregar tarefas:", error);
        return [];
    }
}

let tasks = loadTasks();

let activeFilter = "all";

// ==========================================
// SALVAR TAREFAS
// ==========================================

function saveTasks() {
    try {
        localStorage.setItem(
            "taskflow_tasks",
            JSON.stringify(tasks)
        );
    } catch (error) {
        alert("Não foi possível salvar as tarefas no navegador.");
        console.error(error);
    }
}

// ==========================================
// DATA ATUAL
// ==========================================

function getLocalDate() {
    const now = new Date();

    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

function formatDate(dateString) {
    if (!dateString) return "Sem data definida";

    const parts = dateString.split("-");

    if (parts.length !== 3) return "Data inválida";

    return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

// ==========================================
// DATA NO CABEÇALHO
// ==========================================

function updateDate() {
    const date = new Date();

    document.getElementById("todayDate").textContent =
        date.toLocaleDateString("pt-BR", {
            weekday: "long",
            day: "2-digit",
            month: "long",
            year: "numeric"
        });
}

// ==========================================
// SEGURANÇA DO TEXTO
// ==========================================

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => {
        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return entities[character];
    });
}

// ==========================================
// ATUALIZAR ESTATÍSTICAS
// ==========================================

function updateStatistics() {
    const total = tasks.length;

    const completed = tasks.filter(
        task => task.completed
    ).length;

    const pending = total - completed;

    const progress = total > 0
        ? Math.round((completed / total) * 100)
        : 0;

    document.getElementById("totalTasks").textContent = total;

    document.getElementById("pendingTasks").textContent = pending;

    document.getElementById("completedTasks").textContent = completed;

    document.getElementById("progressPercent").textContent =
        `${progress}%`;

    document.getElementById("progressLabel").textContent =
        `${progress}%`;

    document.getElementById("progressFill").style.width =
        `${progress}%`;

    document.getElementById("allCount").textContent = total;

    document.getElementById("pendingCount").textContent = pending;

    document.getElementById("completedCount").textContent = completed;
}

// ==========================================
// FILTRAR TAREFAS
// ==========================================

function getFilteredTasks() {
    const search = searchTask.value.toLowerCase().trim();

    const priority = priorityFilter.value;

    return tasks.filter(task => {

        const matchesSearch =
            task.title.toLowerCase().includes(search) ||
            task.category.toLowerCase().includes(search);

        const matchesPriority =
            priority === "all" ||
            task.priority === priority;

        let matchesStatus = true;

        if (activeFilter === "pending") {
            matchesStatus = !task.completed;
        }

        if (activeFilter === "completed") {
            matchesStatus = task.completed;
        }

        if (activeFilter === "today") {
            matchesStatus = task.date === getLocalDate();
        }

        return matchesSearch && matchesPriority && matchesStatus;
    });
}

// ==========================================
// CRIAR CARTÃO DE TAREFA
// ==========================================

function createTaskCard(task) {
    const title = escapeHTML(task.title);
    const category = escapeHTML(task.category);
    const priority = escapeHTML(task.priority);

    const date = formatDate(task.date);

    return `
        <article class="task-item ${task.completed ? "done" : ""}"
            data-id="${escapeHTML(task.id)}">

            <div class="task-left">

                <input
                    type="checkbox"
                    class="task-check"
                    data-action="complete"
                    data-id="${escapeHTML(task.id)}"
                    ${task.completed ? "checked" : ""}
                    aria-label="Marcar tarefa como concluída"
                >

                <div class="task-info">

                    <h3>${title}</h3>

                    <p>
                        ${category} • Entrega: ${date}
                    </p>

                </div>

            </div>

            <div class="task-right">

                <span class="priority ${priority}">
                    ${priority}
                </span>

                <button
                    class="delete-button"
                    data-action="delete"
                    data-id="${escapeHTML(task.id)}"
                    aria-label="Excluir tarefa"
                    title="Excluir tarefa"
                >
                    🗑
                </button>

            </div>

        </article>
    `;
}

// ==========================================
// EXIBIR TAREFAS
// ==========================================

function renderTasks() {
    const filteredTasks = getFilteredTasks();

    // Prioriza tarefas pendentes e de maior prioridade
    const priorityOrder = {
        "Alta": 1,
        "Média": 2,
        "Baixa": 3
    };

    filteredTasks.sort((a, b) => {

        if (a.completed !== b.completed) {
            return Number(a.completed) - Number(b.completed);
        }

        if (priorityOrder[a.priority] !== priorityOrder[b.priority]) {
            return priorityOrder[a.priority] - priorityOrder[b.priority];
        }

        if (a.date && b.date) {
            return a.date.localeCompare(b.date);
        }

        return a.date ? -1 : b.date ? 1 : 0;
    });

    taskList.innerHTML = filteredTasks
        .map(createTaskCard)
        .join("");

    emptyState.hidden = filteredTasks.length !== 0;
}

// ==========================================
// TITULO DA LISTA
// ==========================================

function updateListTitle() {
    const titles = {
        all: "Todas as tarefas",
        pending: "Tarefas pendentes",
        completed: "Tarefas concluídas",
        today: "Tarefas para hoje"
    };

    document.getElementById("listTitle").textContent =
        titles[activeFilter];
}

// ==========================================
// ATUALIZAR TODA A INTERFACE
// ==========================================

function updateApp() {
    updateStatistics();
    renderTasks();
    updateListTitle();
}

// ==========================================
// ABRIR E FECHAR FORMULÁRIO
// ==========================================

openFormButton.addEventListener("click", () => {
    taskForm.hidden = false;

    document.getElementById("taskTitle").focus();

    taskForm.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
    });
});

function closeForm() {
    taskForm.hidden = true;
    taskForm.reset();
}

cancelFormButton.addEventListener("click", closeForm);

// ==========================================
// CADASTRAR NOVA TAREFA
// ==========================================

taskForm.addEventListener("submit", event => {
    event.preventDefault();

    const title = document.getElementById("taskTitle")
        .value.trim();

    const category = document.getElementById("taskCategory")
        .value;

    const priority = document.getElementById("taskPriority")
        .value;

    const date = document.getElementById("taskDate")
        .value;

    if (!title) {
        alert("Digite o nome da tarefa.");
        return;
    }

    const validCategories = [
        "Pessoal",
        "Estudos",
        "Trabalho",
        "Projetos",
        "Outros"
    ];

    const validPriorities = [
        "Baixa",
        "Média",
        "Alta"
    ];

    if (
        !validCategories.includes(category) ||
        !validPriorities.includes(priority)
    ) {
        alert("Verifique os dados da tarefa.");
        return;
    }

    const newTask = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        title: title,
        category: category,
        priority: priority,
        date: date,
        completed: false,
        createdAt: new Date().toISOString()
    };

    tasks.push(newTask);

    saveTasks();

    closeForm();

    // Volta para todas as tarefas
    activeFilter = "all";

    document.querySelectorAll(".nav-item").forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.filter === "all"
        );
    });

    searchTask.value = "";
    priorityFilter.value = "all";

    updateApp();
});

// ==========================================
// MARCAR COMO CONCLUÍDA OU EXCLUIR
// ==========================================

taskList.addEventListener("change", event => {

    const checkbox = event.target.closest(
        '[data-action="complete"]'
    );

    if (!checkbox) return;

    const task = tasks.find(
        item => item.id === checkbox.dataset.id
    );

    if (!task) return;

    task.completed = checkbox.checked;

    saveTasks();
    updateApp();
});

taskList.addEventListener("click", event => {

    const button = event.target.closest(
        '[data-action="delete"]'
    );

    if (!button) return;

    const id = button.dataset.id;

    const confirmed = confirm(
        "Tem certeza de que deseja excluir esta tarefa?"
    );

    if (!confirmed) return;

    tasks = tasks.filter(task => task.id !== id);

    saveTasks();
    updateApp();
});

// ==========================================
// MENU DE NAVEGAÇÃO
// ==========================================

document.querySelectorAll(".nav-item").forEach(button => {

    button.addEventListener("click", () => {

        document.querySelectorAll(".nav-item").forEach(item => {
            item.classList.remove("active");
        });

        button.classList.add("active");

        activeFilter = button.dataset.filter;

        updateApp();

        sidebar.classList.remove("open");
    });

});

// ==========================================
// PESQUISA E FILTRO DE PRIORIDADE
// ==========================================

searchTask.addEventListener("input", renderTasks);

priorityFilter.addEventListener("change", renderTasks);

// ==========================================
// MENU MOBILE
// ==========================================

mobileMenu.addEventListener("click", () => {
    sidebar.classList.toggle("open");
});

// ==========================================
// TEMA CLARO E ESCURO
// ==========================================

function loadTheme() {
    const savedTheme = localStorage.getItem("taskflow_theme");

    if (savedTheme === "light") {
        document.body.classList.add("light");
    }
}

themeButton.addEventListener("click", () => {

    document.body.classList.toggle("light");

    const theme = document.body.classList.contains("light")
        ? "light"
        : "dark";

    localStorage.setItem("taskflow_theme", theme);
});

// ==========================================
// INICIALIZAR SISTEMA
// ==========================================

loadTheme();
updateDate();
updateApp();

console.log("TaskFlow iniciado com sucesso!");
