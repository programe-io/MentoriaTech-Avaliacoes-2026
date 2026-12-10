
const $ = selector => document.querySelector(selector);

const STORAGE_KEY = 'taskflow_tasks_v1';

let tasks = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
let activeFilter = 'all';
let editingId = null;

function saveTasks() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function today() {
    const d = new Date();

    return [
        d.getFullYear(),
        String(d.getMonth() + 1).padStart(2, '0'),
        String(d.getDate()).padStart(2, '0')
    ].join('-');
}

function formatDate(date) {
    if (!date) return 'Sem prazo';

    const [y, m, d] = date.split('-');

    return `${d}/${m}/${y}`;
}

function updateStats() {
    const done = tasks.filter(t => t.completed).length;
    const pending = tasks.length - done;
    const progress = tasks.length
        ? Math.round(done / tasks.length * 100)
        : 0;

    $('#total').textContent = tasks.length;
    $('#pending').textContent = pending;
    $('#completed').textContent = done;
    $('#progress').textContent = progress + '%';
    $('#progress-bar').style.width = progress + '%';
}

function render() {
    updateStats();

    const list = $('#task-list');
    const search = $('#search').value.toLowerCase();

    let visible = tasks.filter(task => {
        const matchesFilter =
            activeFilter === 'all' ||
            (activeFilter === 'today' &&
                task.dueDate === today() && !task.completed) ||
            (activeFilter === 'pending' && !task.completed) ||
            (activeFilter === 'completed' && task.completed);

        const matchesSearch =
            (task.title + ' ' + task.description + ' ' + task.category)
            .toLowerCase().includes(search);

        return matchesFilter && matchesSearch;
    });

    const sort = $('#sort').value;

    visible.sort((a, b) => {
        if (sort === 'due') {
            return (a.dueDate || '9999-99-99')
                .localeCompare(b.dueDate || '9999-99-99');
        }

        if (sort === 'priority') {
            const rank = { high: 3, medium: 2, low: 1 };
            return rank[b.priority] - rank[a.priority];
        }

        return b.createdAt - a.createdAt;
    });

    list.innerHTML = '';

    $('#empty').classList.toggle('hidden', visible.length > 0);

    visible.forEach(task => {
        const card = document.createElement('article');
        card.className = 'task-card';

        if (task.completed) card.classList.add('completed');

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = task.completed;

        checkbox.addEventListener('change', () => {
            task.completed = checkbox.checked;
            saveTasks();
            render();
        });

        const content = document.createElement('div');
        content.className = 'task-content';

        const title = document.createElement('h3');
        title.textContent = task.title;

        const description = document.createElement('p');
        description.textContent = task.description;

        const meta = document.createElement('div');
        meta.className = 'task-meta';

        const category = document.createElement('span');
        category.className = 'tag';
        category.textContent = task.category;

        const priority = document.createElement('span');
        priority.className = 'tag ' + task.priority;

        priority.textContent = {
            high: 'Alta prioridade',
            medium: 'Média prioridade',
            low: 'Baixa prioridade'
        }[task.priority];

        const due = document.createElement('span');
        due.className = 'tag';
        due.textContent = 'Prazo: ' + formatDate(task.dueDate);

        meta.append(category, priority, due);

        content.append(title);

        if (task.description) {
            content.append(description);
        }

        content.append(meta);

        const actions = document.createElement('div');
        actions.className = 'task-actions';

        const edit = document.createElement('button');
        edit.textContent = '✎';
        edit.title = 'Editar';

        edit.addEventListener('click', () => openForm(task.id));

        const remove = document.createElement('button');
        remove.textContent = '×';
        remove.title = 'Excluir';

        remove.addEventListener('click', () => {
            if (!confirm('Excluir esta tarefa?')) return;

            tasks = tasks.filter(t => t.id !== task.id);
            saveTasks();
            render();
        });

        actions.append(edit, remove);

        card.append(checkbox, content, actions);
        list.append(card);
    });
}

function openForm(id = null) {
    editingId = id;

    const task = tasks.find(t => t.id === id);

    $('#form-title').textContent = task
        ? 'Editar tarefa'
        : 'Criar tarefa';

    $('#title').value = task?.title || '';
    $('#description').value = task?.description || '';
    $('#category').value = task?.category || 'Pessoal';
    $('#priority').value = task?.priority || 'medium';
    $('#due-date').value = task?.dueDate || '';

    $('#task-form').classList.remove('hidden');
    $('#title').focus();
}

function closeForm() {
    $('#task-form').classList.add('hidden');
    $('#task-form').reset();

    editingId = null;
}

$('#task-form').addEventListener('submit', event => {
    event.preventDefault();

    const data = {
        title: $('#title').value.trim(),
        description: $('#description').value.trim(),
        category: $('#category').value,
        priority: $('#priority').value,
        dueDate: $('#due-date').value
    };

    if (!data.title) return;

    if (editingId) {
        tasks = tasks.map(task =>
            task.id === editingId
                ? { ...task, ...data }
                : task
        );
    } else {
        tasks.push({
            id: crypto.randomUUID(),
            ...data,
            completed: false,
            createdAt: Date.now()
        });
    }

    saveTasks();
    closeForm();
    render();
});

$('#open-form').addEventListener('click', () => openForm());

$('#cancel').addEventListener('click', closeForm);

$('#search').addEventListener('input', render);

$('#sort').addEventListener('change', render);

document.querySelectorAll('.filter').forEach(button => {
    button.addEventListener('click', () => {
        activeFilter = button.dataset.filter;

        document.querySelectorAll('.filter').forEach(item => {
            item.classList.toggle('active', item === button);
        });

        $('#page-title').textContent = {
            all: 'Todas as tarefas',
            today: 'Tarefas de hoje',
            pending: 'Tarefas pendentes',
            completed: 'Tarefas concluídas'
        }[activeFilter];

        render();
    });
});

$('#current-date').textContent =
    new Date().toLocaleDateString('pt-BR', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    });

render();
