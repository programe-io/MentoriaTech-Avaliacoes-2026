
const $ = selector => document.querySelector(selector);

const STORAGE_KEY = 'anamnesis_records_v1';

const fields = [
    'name',
    'birth',
    'sex',
    'phone',
    'email',
    'job',
    'marital',
    'complaint',
    'symptom-start',
    'intensity',
    'symptoms',
    'diseases',
    'surgeries',
    'family-history',
    'medications',
    'allergies',
    'reactions',
    'smoking',
    'alcohol',
    'exercise',
    'sleep',
    'habits',
    'observations',
    'conduct',
    'professional',
    'registration'
];

let records = JSON.parse(
    localStorage.getItem(STORAGE_KEY) || '[]'
);

let editingId = null;

// DATA ATUAL

$('#today').textContent = new Date().toLocaleDateString(
    'pt-BR',
    {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    }
);

// SALVAR NO NAVEGADOR

function saveStorage() {
    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(records)
    );
}

// OBTER DADOS DO FORMULÁRIO

function getFormData() {
    const data = {};

    fields.forEach(id => {
        data[id] = $('#' + id).value.trim();
    });

    return data;
}

// PREENCHER FORMULÁRIO

function fillForm(record) {
    fields.forEach(id => {
        $('#' + id).value = record[id] || '';
    });
}

// LIMPAR FORMULÁRIO

function clearForm() {
    $('#anamnesis-form').reset();
    editingId = null;
}

// NAVEGAÇÃO

function showSection(section) {
    $('#form-section').classList.toggle(
        'hidden',
        section !== 'form'
    );

    $('#records-section').classList.toggle(
        'hidden',
        section !== 'records'
    );

    document.querySelectorAll('.nav-button').forEach(button => {
        button.classList.toggle(
            'active',
            button.dataset.section === section
        );
    });
}

document.querySelectorAll('.nav-button').forEach(button => {
    button.addEventListener('click', () => {
        showSection(button.dataset.section);
    });
});

// SALVAR FICHA

$('#anamnesis-form').addEventListener('submit', event => {
    event.preventDefault();

    const data = getFormData();

    if (!data.name) {
        alert('Informe o nome do paciente.');
        return;
    }

    if (editingId) {
        records = records.map(record =>
            record.id === editingId
                ? {
                    ...record,
                    ...data,
                    updatedAt: new Date().toISOString()
                }
                : record
        );

        alert('Ficha atualizada com sucesso!');

    } else {
        const newRecord = {
            id: crypto.randomUUID(),
            ...data,
            createdAt: new Date().toISOString()
        };

        records.push(newRecord);

        alert('Ficha cadastrada com sucesso!');
    }

    saveStorage();

    clearForm();

    renderRecords();

    showSection('records');
});

// NOVA FICHA

$('#new-record').addEventListener('click', () => {
    clearForm();
    showSection('form');
});

// LISTAR FICHAS

function renderRecords() {
    const container = $('#records-list');

    const search = $('#record-search')
        .value
        .toLowerCase();

    const filtered = records.filter(record =>
        record.name.toLowerCase().includes(search)
    );

    container.innerHTML = '';

    if (filtered.length === 0) {
        const empty = document.createElement('div');

        empty.className = 'empty-records';

        empty.textContent = records.length
            ? 'Nenhum paciente encontrado.'
            : 'Nenhuma ficha cadastrada ainda.';

        container.append(empty);

        return;
    }

    filtered.forEach(record => {
        const card = document.createElement('article');

        card.className = 'record-card';

        const info = document.createElement('div');

        const name = document.createElement('h3');

        name.textContent = record.name;

        const date = document.createElement('p');

        date.textContent =
            'Nascimento: ' + (record.birth || 'Não informado');

        const phone = document.createElement('p');

        phone.textContent =
            'Telefone: ' + (record.phone || 'Não informado');

        const created = document.createElement('p');

        created.textContent =
            'Cadastro: ' +
            new Date(record.createdAt).toLocaleDateString('pt-BR');

        info.append(name, date, phone, created);

        const actions = document.createElement('div');

        actions.className = 'record-actions';

        // EDITAR

        const edit = document.createElement('button');

        edit.textContent = 'Editar';

        edit.addEventListener('click', () => {
            editingId = record.id;

            fillForm(record);

            showSection('form');

            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });

        // IMPRIMIR

        const print = document.createElement('button');

        print.textContent = 'Imprimir';

        print.addEventListener('click', () => {
            editingId = record.id;

            fillForm(record);

            showSection('form');

            setTimeout(() => {
                window.print();
            }, 300);
        });

        // EXCLUIR

        const remove = document.createElement('button');

        remove.textContent = 'Excluir';

        remove.className = 'delete';

        remove.addEventListener('click', () => {
            const confirmation = confirm(
                `Deseja realmente excluir a ficha de ${record.name}?`
            );

            if (!confirmation) return;

            records = records.filter(
                item => item.id !== record.id
            );

            saveStorage();

            renderRecords();
        });

        actions.append(edit, print, remove);

        card.append(info, actions);

        container.append(card);
    });
}

// PESQUISAR PACIENTES

$('#record-search').addEventListener(
    'input',
    renderRecords
);

// LIMPAR FORMULÁRIO

$('#anamnesis-form').addEventListener('reset', () => {
    editingId = null;
});

// INICIALIZAÇÃO

renderRecords();
