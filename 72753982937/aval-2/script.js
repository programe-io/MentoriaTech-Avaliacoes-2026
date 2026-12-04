
// Recuperar tarefas armazenadas
let tasks = JSON.parse(
    localStorage.getItem("tasks")
) || [];

let editingId = null;

// Elementos do sistema
const form = document.getElementById("taskForm");
const taskName = document.getElementById("taskName");
const priority = document.getElementById("priority");
const deadline = document.getElementById("deadline");
const taskList = document.getElementById("taskList");

// Salvar dados
function saveTasks() {
    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );
}

// Atualizar estatísticas
function updateStats() {

    document.getElementById("total").textContent =
        tasks.length;

    document.getElementById("pending").textContent =
        tasks.filter(t => !t.completed).length;

    document.getElementById("completed").textContent =
        tasks.filter(t => t.completed).length;
}

// Cadastrar ou editar tarefa
form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = taskName.value.trim();

    if (!name) return;

    if (editingId !== null) {

        const task = tasks.find(t => t.id === editingId);

        if (task) {
            task.name = name;
            task.priority = priority.value;
            task.deadline = deadline.value;
        }

        editingId = null;

        document.getElementById("formTitle").textContent =
            "Cadastrar nova tarefa";

        document.getElementById("submitButton").textContent =
            "+ Adicionar tarefa";

        document.getElementById("cancelEdit").style.display =
            "none";

    } else {

        const newTask = {
            id: Date.now(),
            name: name,
            priority: priority.value,
            deadline: deadline.value,
            completed: false
        };

        tasks.push(newTask);
    }

    saveTasks();
    renderTasks();
    form.reset();

});

// Exibir tarefas
function renderTasks() {

    taskList.innerHTML = "";

    const search = document.getElementById("search")
        .value.toLowerCase();

    const filter = document.getElementById("filter").value;

    let filteredTasks = tasks.filter(task => {

        const matchesSearch =
            task.name.toLowerCase().includes(search);

        const matchesFilter =
            filter === "todas" ||
            (filter === "pendente" && !task.completed) ||
            (filter === "concluida" && task.completed);

        return matchesSearch && matchesFilter;
    });

    if (filteredTasks.length === 0) {

        taskList.innerHTML =
            '<div class="empty">Nenhuma tarefa encontrada.</div>';

    }

    filteredTasks.forEach(task => {

        const div = document.createElement("div");

        div.className = "task";

        const info = document.createElement("div");
        info.className = "task-info";

        if (task.completed) {
            info.classList.add("completed");
        }

        const title = document.createElement("h3");
        title.textContent = task.name;

        const description = document.createElement("p");

        description.textContent =
            "Prazo: " + (task.deadline || "Não definido");

        const badge = document.createElement("span");
        badge.className = "priority " + task.priority;

        const priorityNames = {
            baixa: "Baixa",
            media: "Média",
            alta: "Alta"
        };

        badge.textContent =
            "Prioridade: " + priorityNames[task.priority];

        info.append(title, description, badge);

        const actions = document.createElement("div");
        actions.className = "actions";

        const doneButton = document.createElement("button");
        doneButton.className = "btn-done";
        doneButton.textContent =
            task.completed ? "Reabrir" : "Concluir";

        doneButton.addEventListener("click", () => {
            toggleTask(task.id);
        });

        const editButton = document.createElement("button");
        editButton.className = "btn-edit";
        editButton.textContent = "Editar";

        editButton.addEventListener("click", () => {
            editTask(task.id);
        });

        const deleteButton = document.createElement("button");
        deleteButton.className = "btn-delete";
        deleteButton.textContent = "Excluir";

        deleteButton.addEventListener("click", () => {
            deleteTask(task.id);
        });

        actions.append(
            doneButton,
            editButton,
            deleteButton
        );

        div.append(info, actions);

        taskList.appendChild(div);

    });

    updateStats();
}

// Concluir ou reabrir tarefa
function toggleTask(id) {

    tasks = tasks.map(task => {

        if (task.id === id) {
            task.completed = !task.completed;
        }

        return task;

    });

    saveTasks();
    renderTasks();
}

// Editar tarefa
function editTask(id) {

    const task = tasks.find(t => t.id === id);

    if (!task) return;

    taskName.value = task.name;
    priority.value = task.priority;
    deadline.value = task.deadline;

    editingId = id;

    document.getElementById("formTitle").textContent =
        "Editar tarefa";

    document.getElementById("submitButton").textContent =
        "Salvar alterações";

    document.getElementById("cancelEdit").style.display =
        "block";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// Cancelar edição
document.getElementById("cancelEdit")
.addEventListener("click", () => {

    editingId = null;
    form.reset();

    document.getElementById("formTitle").textContent =
        "Cadastrar nova tarefa";

    document.getElementById("submitButton").textContent =
        "+ Adicionar tarefa";

    document.getElementById("cancelEdit").style.display =
        "none";
});

// Excluir tarefa
function deleteTask(id) {

    if (!confirm("Deseja realmente excluir esta tarefa?")) {
        return;
    }

    tasks = tasks.filter(task => task.id !== id);

    saveTasks();
    renderTasks();
}

// Pesquisar tarefas
document.getElementById("search")
.addEventListener("input", renderTasks);

// Filtrar tarefas
document.getElementById("filter")
.addEventListener("change", renderTasks);

// Inicializar sistema
renderTasks();
