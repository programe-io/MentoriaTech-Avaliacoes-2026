
const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

const totalElement = document.getElementById("total");
const pendingElement = document.getElementById("pending");
const completedElement = document.getElementById("completed");

const progress = document.getElementById("progress");
const progressText = document.getElementById("progressText");
const emptyMessage = document.getElementById("emptyMessage");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

// ADICIONAR TAREFA

taskForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const taskName = taskInput.value.trim();

    if (taskName === "") return;

    const task = {
        id: Date.now(),
        name: taskName,
        completed: false
    };

    tasks.push(task);

    saveTasks();
    renderTasks();

    taskInput.value = "";
    taskInput.focus();
});

// SALVAR NO NAVEGADOR

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// EXIBIR TAREFAS

function renderTasks() {

    taskList.innerHTML = "";

    let filteredTasks = tasks.filter(task => {

        if (currentFilter === "pending") {
            return !task.completed;
        }

        if (currentFilter === "completed") {
            return task.completed;
        }

        return true;
    });

    emptyMessage.style.display =
        filteredTasks.length === 0 ? "block" : "none";

    filteredTasks.forEach(task => {

        const item = document.createElement("div");

        item.className = "task-item";

        if (task.completed) {
            item.classList.add("done");
        }

        const left = document.createElement("div");
        left.className = "task-left";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        checkbox.addEventListener("change", () => {
            toggleTask(task.id);
        });

        const name = document.createElement("span");
        name.className = "task-name";
        name.textContent = task.name;

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-btn";
        deleteButton.textContent = "Excluir";

        deleteButton.addEventListener("click", () => {
            deleteTask(task.id);
        });

        left.appendChild(checkbox);
        left.appendChild(name);

        item.appendChild(left);
        item.appendChild(deleteButton);

        taskList.appendChild(item);

    });

    updateStatistics();
}

// CONCLUIR TAREFA

function toggleTask(id) {

    tasks = tasks.map(task => {

        if (task.id === id) {
            return {
                ...task,
                completed: !task.completed
            };
        }

        return task;
    });

    saveTasks();
    renderTasks();
}

// EXCLUIR TAREFA

function deleteTask(id) {

    tasks = tasks.filter(task => task.id !== id);

    saveTasks();
    renderTasks();
}

// ATUALIZAR ESTATÍSTICAS

function updateStatistics() {

    const total = tasks.length;

    const completedCount =
        tasks.filter(task => task.completed).length;

    const pendingCount = total - completedCount;

    totalElement.textContent = total;
    completedElement.textContent = completedCount;
    pendingElement.textContent = pendingCount;

    const percentage = total === 0
        ? 0
        : Math.round((completedCount / total) * 100);

    progress.style.width = percentage + "%";
    progressText.textContent = percentage + "%";
}

// FILTRAR TAREFAS

document.querySelectorAll(".nav-btn").forEach(button => {

    button.addEventListener("click", () => {

        document.querySelectorAll(".nav-btn").forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        currentFilter = button.dataset.filter;

        renderTasks();
    });

});

// DATA ATUAL

function updateDate() {

    const now = new Date();

    document.getElementById("date").textContent =
        now.toLocaleDateString("pt-BR", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        });
}

// INICIALIZAÇÃO

updateDate();
renderTasks();
