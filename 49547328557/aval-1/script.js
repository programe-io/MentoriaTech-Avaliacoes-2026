const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const list = document.getElementById("task-list");
const filterButtons = document.querySelectorAll(".filter-btn");

let tasks = JSON.parse(localStorage.getItem("tasks_pt")) || [];
let currentFilter = "all";

function saveTasks() {
  localStorage.setItem("tasks_pt", JSON.stringify(tasks));
  }

  function renderTasks() {
    list.innerHTML = "";

      const filtered = tasks.filter((task) => {
          if (currentFilter === "active") return !task.completed;
              if (currentFilter === "completed") return task.completed;
                  return true;
                    });

                      if (filtered.length === 0) {
                          list.innerHTML = '<li class="empty">Nenhuma tarefa por aqui.</li>';
                              return;
                                }

                                  filtered.forEach((task) => {
                                      const li = document.createElement("li");
                                          if (task.completed) li.classList.add("completed");

                                              const left = document.createElement("div");
                                                  left.className = "task-left";
                                                      left.addEventListener("click", () => toggleTask(task.id));

                                                          const checkbox = document.createElement("input");
                                                              checkbox.type = "checkbox";
                                                                  checkbox.checked = task.completed;

                                                                      const span = document.createElement("span");
                                                                          span.className = "task-text";
                                                                              span.textContent = task.text;

                                                                                  left.append(checkbox, span);

                                                                                      const delBtn = document.createElement("button");
                                                                                          delBtn.type = "button";
                                                                                              delBtn.className = "delete-btn";
                                                                                                  delBtn.textContent = "✕";
                                                                                                      delBtn.title = "Eliminar tarefa";
                                                                                                          delBtn.addEventListener("click", () => deleteTask(task.id));

                                                                                                              li.append(left, delBtn);
                                                                                                                  list.appendChild(li);
                                                                                                                    });
                                                                                                                    }

                                                                                                                    function addTask(text) {
                                                                                                                      tasks.unshift({
                                                                                                                          id: Date.now(),
                                                                                                                              text: text.trim(),
                                                                                                                                  completed: false,
                                                                                                                                    });
                                                                                                                                      saveTasks();
                                                                                                                                        renderTasks();
                                                                                                                                        }

                                                                                                                                        function toggleTask(id) {
                                                                                                                                          tasks = tasks.map((task) =>
                                                                                                                                              task.id === id ? { ...task, completed: !task.completed } : task
                                                                                                                                                );
                                                                                                                                                  saveTasks();
                                                                                                                                                    renderTasks();
                                                                                                                                                    }

                                                                                                                                                    function deleteTask(id) {
                                                                                                                                                      tasks = tasks.filter((task) => task.id !== id);
                                                                                                                                                        saveTasks();
                                                                                                                                                          renderTasks();
                                                                                                                                                          }

                                                                                                                                                          form.addEventListener("submit", (e) => {
                                                                                                                                                            e.preventDefault();
                                                                                                                                                              if (!input.value.trim()) return;
                                                                                                                                                                addTask(input.value);
                                                                                                                                                                  input.value = "";
                                                                                                                                                                    input.focus();
                                                                                                                                                                    });

                                                                                                                                                                    filterButtons.forEach((btn) => {
                                                                                                                                                                      btn.addEventListener("click", () => {
                                                                                                                                                                          filterButtons.forEach((b) => b.classList.remove("active"));
                                                                                                                                                                              btn.classList.add("active");
                                                                                                                                                                                  currentFilter = btn.dataset.filter;
                                                                                                                                                                                      renderTasks();
                                                                                                                                                                                        });
                                                                                                                                                                                        });

                                                                                                                                                                                        renderTasks();
                                                                                                                                                                                        