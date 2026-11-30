let tarefas = [];
let geradorCodigo = 0;

function validarDadosTarefa(titulo, prioridade) {
    if (titulo.trim().length < 5) {
        throw new Error('O título deve ter no mínimo 5 caracteres');
    }

    if (prioridade < 1 || prioridade > 3) {
        throw new Error('Informe uma prioridade entre 1 e 3');
    }
}

function buscarTarefa(codigoTarefa) {
    const tarefaBuscada = tarefas.find(
        tarefa => tarefa.codigo === codigoTarefa
    );

    if (!tarefaBuscada) {
        throw new Error('Código de tarefa não encontrado');
    }

    return tarefaBuscada;
}

function cadastrarTarefa(titulo, prioridade) {
    validarDadosTarefa(titulo, prioridade);

    let tarefa = {
        codigo: ++geradorCodigo,
        titulo: titulo.trim(),
        prioridade: Number(prioridade),
        status: true
    };

    tarefas.push(tarefa);
}

function listarTarefas() {
    return tarefas;
}

function concluirTarefa(codigo) {
    let tarefa = buscarTarefa(codigo);

    if (tarefa.status === false) {
        throw new Error('Tarefa já estava como concluída');
    }

    tarefa.status = false;
}

function alterarPrioridade(codigo, novaPrioridade) {
    let tarefa = buscarTarefa(codigo);

    validarDadosTarefa(tarefa.titulo, novaPrioridade);

    tarefa.prioridade = Number(novaPrioridade);
}

const form = document.getElementById('form-tarefa');
const inputTitulo = document.getElementById('titulo');
const selectPrioridade = document.getElementById('prioridade');
const listaElement = document.getElementById('lista-tarefas');
const erroElement = document.getElementById('mensagem-erro');

function renderizarTarefas() {
    listaElement.innerHTML = '';

    listarTarefas().forEach(tarefa => {
        const li = document.createElement('li');
        if (!tarefa.status) {
            li.classList.add('concluida');
        }

        li.innerHTML = `
            <span><strong>#${tarefa.codigo}</strong> - ${tarefa.titulo}</span>
            <div class="acoes">
                <select onchange="mudarPrioridadeUI(${tarefa.codigo}, this.value)" ${!tarefa.status ? 'disabled' : ''}>
                    <option value="1" ${tarefa.prioridade === 1 ? 'selected' : ''}>P1 (Alta)</option>
                    <option value="2" ${tarefa.prioridade === 2 ? 'selected' : ''}>P2 (Média)</option>
                    <option value="3" ${tarefa.prioridade === 3 ? 'selected' : ''}>P3 (Baixa)</option>
                </select>
                <button class="btn-concluir" onclick="concluirTarefaUI(${tarefa.codigo})" ${!tarefa.status ? 'disabled' : ''}>
                    ${tarefa.status ? 'Concluir' : 'Concluída'}
                </button>
            </div>
        `;

        listaElement.appendChild(li);
    });
}

form.addEventListener('submit', (evento) => {
    evento.preventDefault();
    erroElement.textContent = '';

    try {
        cadastrarTarefa(inputTitulo.value, Number(selectPrioridade.value));
        inputTitulo.value = '';
        renderizarTarefas();
    } catch (erro) {
        erroElement.textContent = erro.message;
    }
});

function concluirTarefaUI(codigo) {
    erroElement.textContent = '';
    try {
        concluirTarefa(codigo);
        renderizarTarefas();
    } catch (erro) {
        erroElement.textContent = erro.message;
    }
}

function mudarPrioridadeUI(codigo, novaPrioridade) {
    erroElement.textContent = '';
    try {
        alterarPrioridade(codigo, Number(novaPrioridade));
        renderizarTarefas();
    } catch (erro) {
        erroElement.textContent = erro.message;
    }
}

cadastrarTarefa('Cadastrar Clientes', 1);
renderizarTarefas();