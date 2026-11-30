let tarefas = [];
let geradorCodigo = 0;

function validarDadosTarefa(titulo, prioridade) {
    if (titulo.trim().length < 5) {
        throw new Error('O título deve ter no mínimo 5 caracteres');
    }

    if (prioridade < 1 || prioridade > 3 || isNaN(prioridade)) {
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
        prioridade: prioridade,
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

    tarefa.prioridade = novaPrioridade;
}

const formTarefa = document.getElementById('form-tarefa');
const inputTitulo = document.getElementById('titulo');
const selectPrioridade = document.getElementById('prioridade');
const listaTarefasEl = document.getElementById('lista-tarefas');
const divErro = document.getElementById('mensagem-erro');

function exibirErro(mensagem) {
    divErro.textContent = mensagem;
    divErro.classList.remove('oculto');
}

function limparErro() {
    divErro.textContent = '';
    divErro.classList.add('oculto');
}

function renderizarTarefas() {
    listaTarefasEl.innerHTML = '';
    const todasTarefas = listarTarefas();

    todasTarefas.forEach(tarefa => {
        const li = document.createElement('li');
        li.className = `item-tarefa ${tarefa.status ? '' : 'concluida'}`;

        li.innerHTML = `
            <div class="info-tarefa">
                <span class="titulo-tarefa">#${tarefa.codigo} - ${tarefa.titulo}</span>
                <div class="detalhes">
                    <span class="badge ${tarefa.status ? 'status-ativa' : 'status-concluida'}">
                        ${tarefa.status ? 'Ativa' : 'Concluída'}
                    </span>
                </div>
            </div>

            <div class="acoes-tarefa">
                <select onchange="handleAlterarPrioridade(${tarefa.codigo}, this.value)" ${!tarefa.status ? 'disabled' : ''}>
                    <option value="1" ${tarefa.prioridade === 1 ? 'selected' : ''}>Prioridade 1</option>
                    <option value="2" ${tarefa.prioridade === 2 ? 'selected' : ''}>Prioridade 2</option>
                    <option value="3" ${tarefa.prioridade === 3 ? 'selected' : ''}>Prioridade 3</option>
                </select>

                <button 
                    class="btn-concluir" 
                    onclick="handleConcluirTarefa(${tarefa.codigo})"
                    ${!tarefa.status ? 'disabled' : ''}>
                    ${tarefa.status ? 'Concluir' : 'Concluída'}
                </button>
            </div>
        `;

        listaTarefasEl.appendChild(li);
    });
}

formTarefa.addEventListener('submit', function (event) {
    event.preventDefault();
    limparErro();

    const titulo = inputTitulo.value;
    const prioridade = Number(selectPrioridade.value);

    try {
        cadastrarTarefa(titulo, prioridade);
        inputTitulo.value = '';
        selectPrioridade.value = '1';
        renderizarTarefas();
    } catch (erro) {
        exibirErro(erro.message);
    }
});

function handleConcluirTarefa(codigo) {
    limparErro();
    try {
        concluirTarefa(codigo);
        renderizarTarefas();
    } catch (erro) {
        exibirErro(erro.message);
    }
}

function handleAlterarPrioridade(codigo, novaPrioridade) {
    limparErro();
    try {
        alterarPrioridade(codigo, Number(novaPrioridade));
        renderizarTarefas();
    } catch (erro) {
        exibirErro(erro.message);
    }
}

cadastrarTarefa('Cadastrar Clientes', 1);
alterarPrioridade(1, 2);
renderizarTarefas();