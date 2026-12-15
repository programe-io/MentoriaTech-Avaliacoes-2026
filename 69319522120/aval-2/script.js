// =========================================
// 1. Seleção de Elementos do DOM
// =========================================
const taskForm = document.getElementById('taskForm');
const taskInput = document.getElementById('taskInput');
const prioritySelect = document.getElementById('prioritySelect');
const taskList = document.getElementById('taskList');
const filterBtns = document.querySelectorAll('.filter-btn');
const clearCompletedBtn = document.getElementById('clearCompleted');
const progressLabel = document.getElementById('progressLabel');
const progressPercent = document.getElementById('progressPercent');
const progressFill = document.getElementById('progressFill');
const themeToggle = document.getElementById('themeToggle');

// =========================================
// 2. Estado Inicial e LocalStorage
// =========================================
let tasks = JSON.parse(localStorage.getItem('taskflow_tasks')) || [
  { id: 1, text: 'Revisar layout responsivo em CSS Grid', priority: 'alta', completed: false },
    { id: 2, text: 'Organizar variáveis de tema claro e escuro', priority: 'media', completed: true },
      { id: 3, text: 'Testar salvamento automático no navegador', priority: 'baixa', completed: false }
      ];

      let currentFilter = 'all';

      function saveTasks() {
        localStorage.setItem('taskflow_tasks', JSON.stringify(tasks));
        }

        // =========================================
        // 3. Gerenciamento de Tema (Claro / Escuro)
        // =========================================
        const savedTheme = localStorage.getItem('taskflow_theme') || 'light';
        document.documentElement.setAttribute('data-theme', savedTheme);
        themeToggle.textContent = savedTheme === 'dark' ? '☀️' : '🌙';

        themeToggle.addEventListener('click', () => {
          const current = document.documentElement.getAttribute('data-theme');
            const next = current === 'dark' ? 'light' : 'dark';
              document.documentElement.setAttribute('data-theme', next);
                localStorage.setItem('taskflow_theme', next);
                  themeToggle.textContent = next === 'dark' ? '☀️' : '🌙';
                  });

                  // =========================================
                  // 4. Atualização da Barra de Progresso
                  // =========================================
                  function updateProgress() {
                    const total = tasks.length;
                      const completed = tasks.filter(t => t.completed).length;
                        const percent = total ===
                        