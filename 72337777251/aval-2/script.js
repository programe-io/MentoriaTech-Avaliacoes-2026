// Aluno: RUTE

// Array que vai guardar todas as tarefas
let tarefas = [];
let geradorCodigo = 0;

function validarDadosTarefa(titulo, prioridade) {

    if (titulo.length < 5) {
        throw new Error('O título deve ter no mínimo 5 caracteres');
    }

    if (prioridade < 1 || prioridade > 3) {
        throw new Error('Informe uma prioridade entre 1 e 3');
    }
}

function buscarTarefa(codigoTarefa) {

    const tarefaBuscada = tarefas.find(
        t => t.codigo === codigoTarefa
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
        titulo: titulo,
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

// Elementos HTML
const formTarefa = document.getElementById('form-tarefa');
const inputTitulo = document.getElementById('titulo');
const inputPrioridade = document.getElementById('prioridade');
const listaTarefas = document.getElementById('lista-tarefas');
const mensagem = document.getElementById('mensagem');

// Mostrar mensagem
function mostrarMensagem(texto, cor) {
    mensagem.textContent = texto;
    mensagem.style.color = cor;
}

// Atualizar lista de tarefas
function atualizarLista() {

    listaTarefas.innerHTML = '';

    listarTarefas().forEach(tarefa => {

        const item = document.createElement('li');

        const informacoes = document.createElement('span');

        informacoes.textContent =
            `#${tarefa.codigo} - ${tarefa.titulo} | Prioridade: ${tarefa.prioridade}`;

        if (tarefa.status === false) {
            informacoes.classList.add('concluida');
        }

        item.appendChild(informacoes);

        if (tarefa.status === true) {

            const botao = document.createElement('button');

            botao.textContent = 'Concluir';
            botao.classList.add('btn-concluir');

            botao.addEventListener('click', () => {

                try {
                    concluirTarefa(tarefa.codigo);

                    mostrarMensagem(
                        'Tarefa concluída com sucesso!',
                        'green'
                    );

                    atualizarLista();

                } catch (erro) {
                    mostrarMensagem(erro.message, 'red');
                }

            });

            item.appendChild(botao);
        }

        listaTarefas.appendChild(item);

    });
}

// Cadastrar tarefa pelo formulário
formTarefa.addEventListener('submit', (e) => {

    e.preventDefault();

    try {

        const titulo = inputTitulo.value.trim();
        const prioridade = Number(inputPrioridade.value);

        cadastrarTarefa(titulo, prioridade);

        mostrarMensagem(
            'Tarefa cadastrada com sucesso!',
            'green'
        );

        formTarefa.reset();

        atualizarLista();

    } catch (erro) {

        mostrarMensagem(erro.message, 'red');

    }

});

