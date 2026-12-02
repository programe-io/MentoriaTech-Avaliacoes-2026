// ==========================================
// 1. ESTADO E REGRAS DE NEGÓCIO (MODEL)
// ==========================================

const estado = {
    tarefas: [],
    proximoCodigo: 1
};

/**
 * Valida os dados de entrada conforme as regras do sistema
 */
function validarTarefa(titulo, prioridade) {
    const tituloLimpo = titulo.trim();
    const prioNumero = Number(prioridade);

    if (tituloLimpo.length < 5) {
        throw new Error("O título deve ter no mínimo 5 caracteres.");
    }

    if (!Number.isInteger(prioNumero) || prioNumero < 1 || prioNumero > 3) {
        throw new Error("A prioridade deve ser um valor entre 1 (alta) e 3 (baixa).");
    }

    return { tituloLimpo, prioNumero };
}

/**
 * Cadastra uma nova tarefa no estado
 */
function cadastrarTarefa(titulo, prioridade) {
    const { tituloLimpo, prioNumero } = validarTarefa(titulo, prioridade);

    const novaTarefa = {
        codigo: estado.proximoCodigo++,
        titulo: tituloLimpo,
        prioridade: prioNumero,
        concluida: false
    };

    estado.tarefas.push(novaTarefa);
    return novaTarefa;
}

/**
 * Retorna a lista de tarefas cadastradas
 */
function listarTarefas() {
    return [...estado.tarefas];
}

/**
 * Marca uma tarefa específica como concluída
 */
function concluirTarefa(codigo) {
    const tarefa = estado.tarefas.find(t => t.codigo === codigo);
    if (!tarefa) {
        throw new Error("Tarefa não encontrada.");
    }
    tarefa.concluida = true;
}

/**
 * Altera a prioridade de uma tarefa existente validando a regra
 */
function alterarPrioridade(codigo, novaPrioridade) {
    const prioNumero = Number(novaPrioridade);

    if (!Number.isInteger(prioNumero) || prioNumero < 1 || prioNumero > 3) {
        throw new Error("A prioridade deve ser um valor entre 1 (alta) e 3 (baixa).");
    }

    const tarefa = estado.tarefas.find(t => t.codigo === codigo);
    if (!tarefa) {
        throw new Error("Tarefa não encontrada.");
    }

    tarefa.prioridade = prioNumero;
}

// ==========================================
// 2. MANIPULAÇÃO DO DOM E EVENTOS (VIEW)
// ==========================================

const form = document.getElementById('form-tarefa');
const inputTitulo = document.getElementById('titulo');
const selectPrioridade = document.getElementById('prioridade');
const corpoTabela = document.getElementById('corpo-tabela');
const divErro = document.getElementById('mensagem-erro');

function exibirErro(mensagem) {
    divErro.textContent = mensagem;
    divErro.className = 'erro-visivel';
}

function limparErro() {
    divErro.textContent = '';
    divErro.className = 'erro-oculto';
}

function formatarTextoPrioridade(nivel) {
    const mapa = { 1: '1 - Alta', 2: '2 - Média', 3: '3 - Baixa' };
    return mapa[nivel];
}

function renderizarTabela() {
    corpoTabela.innerHTML = '';
    const tarefas = listarTarefas();

    if (tarefas.length === 0) {
        corpoTabela.innerHTML = '<tr><td colspan="5" style="text-align:center;">Nenhuma tarefa cadastrada.</td></tr>';
        return;
    }

    tarefas.forEach(tarefa => {
        const tr = document.createElement('tr');
        if (tarefa.concluida) {
            tr.classList.add('tarefa-concluida');
        }

        tr.innerHTML = `
            <td>#${tarefa.codigo}</td>
            <td>${tarefa.titulo}</td>
            <td>
                <select class="select-prio-tabela" data-codigo="${tarefa.codigo}" ${tarefa.concluida ? 'disabled' : ''}>
                    <option value="1" ${tarefa.prioridade === 1 ? 'selected' : ''}>1 - Alta</option>
                    <option value="2" ${tarefa.prioridade === 2 ? 'selected' : ''}>2 - Média</option>
                    <option value="3" ${tarefa.prioridade === 3 ? 'selected' : ''}>3 - Baixa</option>
                </select>
            </td>
            <td>
                <span class="badge prio-${tarefa.prioridade}">
                    ${tarefa.concluida ? 'Concluída' : 'Pendente'}
                </span>
            </td>
            <td>
                ${!tarefa.concluida 
                    ? `<button class="btn-acao btn-concluir" data-codigo="${tarefa.codigo}">Concluir</button>` 
                    : '—'}
            </td>
        `;

        corpoTabela.appendChild(tr);
    });
}

// Evento de cadastro
form.addEventListener('submit', (evento) => {
    evento.preventDefault();
    limparErro();

    try {
        cadastrarTarefa(inputTitulo.value, selectPrioridade.value);
        inputTitulo.value = '';
        selectPrioridade.value = '2';
        renderizarTabela();
    } catch (erro) {
        exibirErro(erro.message);
    }
});

// Delegação de eventos na tabela (Concluir e Alterar Prioridade)
corpoTabela.addEventListener('click', (evento) => {
    if (evento.target.classList.contains('btn-concluir')) {
        const codigo = Number(evento.target.dataset.codigo);
        try {
            limparErro();
            concluirTarefa(codigo);
            renderizarTabela();
        } catch (erro) {
            exibirErro(erro.message);
        }
    }
});

corpoTabela.addEventListener('change', (evento) => {
    if (evento.target.classList.contains('select-prio-tabela')) {
        const codigo = Number(evento.target.dataset.codigo);
        const novaPrioridade = evento.target.value;
        try {
            limparErro();
            alterarPrioridade(codigo, novaPrioridade);
            renderizarTabela();
        } catch (erro) {
            exibirErro(erro.message);
        }
    }
});

// Inicializa a interface
renderizarTabela();