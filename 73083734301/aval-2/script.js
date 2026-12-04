const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const emptyMessage = document.getElementById("emptyMessage");

const totalElement = document.getElementById("total");
const pendingElement = document.getElementById("pending");
const completedElement = document.getElementById("completed");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

// Salvar tarefas no navegador
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Atualizar os números do resumo
function updateSummary() {
    const total = tasks.length;

    const completed = tasks.filter(
        task => task.completed
    ).length;

    const pending = total - completed;

    totalElement.textContent = total;
    pendingElement.textContent = pending;
    completedElement.textContent = completed;
}

// Mostrar tarefas na tela
function renderTasks() {
    taskList.innerHTML = "";

    let filteredTasks = tasks;

    if (currentFilter === "pending") {
        filteredTasks = tasks.filter(
            task => !task.completed
        );
    }

    if (currentFilter === "completed") {
        filteredTasks = tasks.filter(
            task => task.completed
        );
    }

    filteredTasks.forEach(task => {
        const li = document.createElement("li");
        li.className = "task";

        if (task.completed) {
            li.classList.add("concluida");
        }

        // Checkbox para concluir
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;
        checkbox.setAttribute(
            "aria-label",
            "Concluir tarefa: " + task.text
        );

        checkbox.addEventListener("change", () => {
            toggleTask(task.id);
        });

        // Texto da tarefa
        const span = document.createElement("span");
        span.textContent = task.text;

        // Botão de excluir
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Excluir";
        deleteButton.className = "excluir";

        deleteButton.addEventListener("click", () => {
            deleteTask(task.id);
        });

        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(deleteButton);

        taskList.appendChild(li);
    });

    emptyMessage.style.display =
        filteredTasks.length === 0 ? "block" : "none";

    updateSummary();
}

// Adicionar tarefa
taskForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const text = taskInput.value.trim();

    if (text === "") {
        return;
    }

    const newTask = {
        id: Date.now(),
        text: text,
        completed: false
    };

    tasks.push(newTask);

    saveTasks();

    taskInput.value = "";
    taskInput.focus();

    renderTasks();
});

// Marcar ou desmarcar tarefa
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

// Excluir tarefa
function deleteTask(id) {
    tasks = tasks.filter(
        task => task.id !== id
    );

    saveTasks();
    renderTasks();
}

// Filtrar tarefas
document.querySelectorAll(".filtro").forEach(button => {
    button.addEventListener("click", () => {
        currentFilter = button.dataset.filter;

        document.querySelectorAll(".filtro").forEach(btn => {
            btn.classList.remove("ativo");
        });

        button.classList.add("ativo");

        renderTasks();
    });
});

// Carregar tarefas ao abrir a página
renderTasks();
