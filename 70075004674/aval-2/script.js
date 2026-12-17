// Lista de tarefas armazenada em memória
const tarefas = [];

const formTarefa = document.getElementById('form-tarefa');
const tabelaTarefas = document.getElementById('tabela-tarefas');
const mensagemVazia = document.getElementById('mensagem-vazia');
const erroValidacao = document.getElementById('erro-validacao');

// Tradução legível da prioridade
function formatarPrioridade(prioridade) {
    if (prioridade === 1) return '1 - Alta';
    if (prioridade === 2) return '2 - Média';
    return '3 - Baixa';
}

// Valida se a prioridade está entre 1 e 3
function prioridadeValida(valor) {
    return Number.isInteger(valor) && valor >= 1 && valor <= 3;
}

// 1. Cadastrar uma nova tarefa
formTarefa.addEventListener('submit', function (event) {
    event.preventDefault();
    erroValidacao.textContent = '';

    const codigo = document.getElementById('codigo').value.trim();
    const titulo = document.getElementById('titulo').value.trim();
    const prioridade = parseInt(document.getElementById('prioridade').value, 10);

    // Regra: título deve ter no mínimo 5 caracteres
    if (titulo.length < 5) {
        erroValidacao.textContent = 'Erro: o título deve ter no mínimo 5 caracteres.';
        return;
    }

    // Regra: prioridade deve ser um valor entre 1 (alta) e 3 (baixa)
    if (!prioridadeValida(prioridade)) {
        erroValidacao.textContent = 'Erro: a prioridade deve ser um número inteiro entre 1 (alta) e 3 (baixa).';
        return;
    }

    // Impede códigos duplicados
    const codigoDuplicado = tarefas.some(t => t.codigo.toLowerCase() === codigo.toLowerCase());
    if (codigoDuplicado) {
        erroValidacao.textContent = 'Erro: já existe uma tarefa cadastrada com esse código.';
        return;
    }

    const novaTarefa = {
        codigo,
        titulo,
        prioridade,
        concluida: false // Status inicial: pendente / não concluída
    };

    tarefas.push(novaTarefa);
    formTarefa.reset();
    listarTarefas();
});

// 2. Listar as tarefas cadastradas
function listarTarefas() {
    tabelaTarefas.innerHTML = '';

    if (tarefas.length === 0) {
        mensagemVazia.style.display = 'block';
        return;
    }

    mensagemVazia.style.display = 'none';

    tarefas.forEach(tarefa => {
        const linha = document.createElement('tr');

        const classeTitulo = tarefa.concluida ? 'texto-concluido' : '';
        const statusTexto = tarefa.concluida ? 'Concluída' : 'Pendente';
        const statusClasse = tarefa.concluida ? 'concluida' : 'pendente';

        linha.innerHTML = `
            <td>${tarefa.codigo}</td>
            <td class="${classeTitulo}">${tarefa.titulo}</td>
            <td>${formatarPrioridade(tarefa.prioridade)}</td>
            <td><span class="badge ${statusClasse}">${statusTexto}</span></td>
            <td>
                <button class="btn-concluir" onclick="marcarComoConcluida('${tarefa.codigo}')">
                    ${tarefa.concluida ? 'Concluída' : 'Concluir'}
                </button>
                <button class="btn-prioridade" onclick="alterarPrioridade('${tarefa.codigo}')">
                    Alterar Prioridade
                </button>
            </td>
        `;

        tabelaTarefas.appendChild(linha);
    });
}

// 3. Marcar uma tarefa como concluída
function marcarComoConcluida(codigo) {
    const tarefa = tarefas.find(t => t.codigo === codigo);
    if (!tarefa) return;

    tarefa.concluida = true;
    listarTarefas();
}

// 4. Alterar a prioridade de uma tarefa (validando 1 a 3)
function alterarPrioridade(codigo) {
    const tarefa = tarefas.find(t => t.codigo === codigo);
    if (!tarefa) return;

    const entrada = prompt(
        `Nova prioridade para "${tarefa.titulo}" (1 = Alta, 2 = Média, 3 = Baixa):`,
        tarefa.prioridade
    );

    if (entrada === null) return; // Cancelado

    const novaPrioridade = parseInt(entrada.trim(), 10);

    if (!prioridadeValida(novaPrioridade)) {
        alert('Prioridade inválida! Digite um valor entre 1 (alta) e 3 (baixa).');
        return;
    }

    tarefa.prioridade = novaPrioridade;
    listarTarefas();
}