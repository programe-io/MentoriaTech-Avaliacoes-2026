
const taskForm = document.getElementById("taskForm");
const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("bleachTasks")) || [];
let currentFilter = "Todas";

function saveTasks() {
    localStorage.setItem("bleachTasks", JSON.stringify(tasks));
}

function renderTasks() {
    taskList.innerHTML = "";

    const filteredTasks = currentFilter === "Todas"
        ? tasks
        : tasks.filter(task => task.status === currentFilter);

    if (filteredTasks.length === 0) {
        taskList.innerHTML = `
            <div class="empty-state">
                <span>刀</span>
                <h3>Nenhuma missão encontrada</h3>
                <p>Registre sua primeira missão, Shinigami.</p>
            </div>
        `;
    }

    filteredTasks.forEach(task => {
        const card = document.createElement("div");
        card.className = "task-card";

        const priorityClass = {
            "Normal": "normal",
            "Alta": "",
            "Crítica": "critical"
        }[task.priority] || "";

        const dateText = task.date
            ? new Date(task.date + "T00:00:00").toLocaleDateString("pt-BR")
            : "Sem prazo";

        card.innerHTML = `
            <div class="task-info">
                <h3></h3>
                <p></p>

                <div class="task-meta">
                    <span class="priority ${priorityClass}">${task.priority}</span>
                    <span>${task.status}</span>
                    <span>${task.division}</span>
                    <span>Prazo: ${dateText}</span>
                </div>
            </div>

            <div class="task-actions">
                <button class="status-btn">Alterar status</button>
                <button class="delete-btn">Excluir</button>
            </div>
        `;

        card.querySelector("h3").textContent = task.name;
        card.querySelector(".task-info p").textContent =
            task.description || "Sem descrição.";

        card.querySelector(".status-btn").addEventListener("click", () => {
            changeStatus(task.id);
        });

        card.querySelector(".delete-btn").addEventListener("click", () => {
            deleteTask(task.id);
        });

        taskList.appendChild(card);
    });

    updateDashboard();
}

function updateDashboard() {
    const total = tasks.length;
    const pending = tasks.filter(t => t.status === "Pendente").length;
    const progress = tasks.filter(t => t.status === "Em andamento").length;
    const completed = tasks.filter(t => t.status === "Concluída").length;

    const percentage = total > 0
        ? Math.round((completed / total) * 100)
        : 0;

    document.getElementById("totalTasks").textContent = total;
    document.getElementById("pendingTasks").textContent = pending;
    document.getElementById("progressTasks").textContent = progress;
    document.getElementById("completedTasks").textContent = completed;

    document.getElementById("progressPercent").textContent =
        percentage + "%";

    document.getElementById("progressBar").style.width =
        percentage + "%";
}

taskForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const task = {
        id: Date.now(),
        name: document.getElementById("taskName").value.trim(),
        description: document.getElementById("taskDescription").value.trim(),
        date: document.getElementById("taskDate").value,
        priority: document.getElementById("taskPriority").value,
        status: document.getElementById("taskStatus").value,
        division: document.getElementById("taskDivision").value
    };

    if (!task.name) return;

    tasks.push(task);

    saveTasks();
    renderTasks();

    taskForm.reset();
});

function changeStatus(id) {
    const task = tasks.find(t => t.id === id);

    if (!task) return;

    const statuses = [
        "Pendente",
        "Em andamento",
        "Concluída"
    ];

    const currentIndex = statuses.indexOf(task.status);

    task.status = statuses[
        (currentIndex + 1) % statuses.length
    ];

    saveTasks();
    renderTasks();
}

function deleteTask(id) {
    if (!confirm("Deseja realmente excluir esta missão?")) {
        return;
    }

    tasks = tasks.filter(t => t.id !== id);

    saveTasks();
    renderTasks();
}

document.querySelectorAll(".filter-btn").forEach(button => {
    button.addEventListener("click", () => {
        document.querySelector(".filter-btn.active")
            ?.classList.remove("active");

        button.classList.add("active");

        currentFilter = button.dataset.filter;

        renderTasks();
    });
});

renderTasks();
