// Array que armazena as tarefas
let tarefas = [];

// Elementos do DOM
const formTarefa = document.getElementById('form-tarefa');
const tabelaTarefas = document.getElementById('tabela-tarefas');
const erroCadastro = document.getElementById('erro-cadastro');
const mensagemStatus = document.getElementById('mensagem-status');

// Função auxiliar para exibir mensagens temporárias
function exibirMensagem(elemento, texto, cor) {
    elemento.textContent = texto;
    elemento.style.color = cor;
    setTimeout(() => {
        elemento.textContent = '';
    }, 4000);
}

// Função auxiliar para traduzir o número da prioridade em texto
function formatarPrioridade(nivel) {
    if (nivel === 1) return '<span class="badge prio-1">1 - Alta</span>';
    if (nivel === 2) return '<span class="badge prio-2">2 - Média</span>';
    return '<span class="badge prio-3">3 - Baixa</span>';
}

// 1. CADASTRAR UMA NOVA TAREFA
formTarefa.addEventListener('submit', function(event) {
    event.preventDefault();

    const codigo = document.getElementById('codigo').value.trim().toUpperCase();
    const titulo = document.getElementById('titulo').value.trim();
    const prioridade = parseInt(document.getElementById('prioridade').value);

    // Validação 1: Código único
    if (tarefas.some(t => t.codigo === codigo)) {
        exibirMensagem(erroCadastro, 'Erro: Já existe uma tarefa com este código.', '#dc2626');
        return;
    }

    // Validação 2: Título com no mínimo 5 caracteres
    if (titulo.length < 5) {
        exibirMensagem(erroCadastro, 'Erro: O título deve ter no mínimo 5 caracteres.', '#dc2626');
        return;
    }

    // Validação 3: Prioridade entre 1 e 3
    if (isNaN(prioridade) || prioridade < 1 || prioridade > 3) {
        exibirMensagem(erroCadastro, 'Erro: A prioridade deve ser 1 (Alta), 2 (Média) ou 3 (Baixa).', '#dc2626');
        return;
    }

    // Criação do objeto tarefa (inicia sempre como não concluída)
    const novaTarefa = {
        codigo,
        titulo,
        prioridade,
        concluida: false
    };

    tarefas.push(novaTarefa);
    formTarefa.reset();
    erroCadastro.textContent = '';
    listarTarefas();
});

// 2. LISTAR AS TAREFAS CADASTRADAS
function listarTarefas() {
    tabelaTarefas.innerHTML = '';

    if (tarefas.length === 0) {
        tabelaTarefas.innerHTML = '<tr><td colspan="4" style="text-align:center;">Nenhuma tarefa cadastrada.</td></tr>';
        return;
    }

    tarefas.forEach(tarefa => {
        const linha = document.createElement('tr');
        const classeTexto = tarefa.concluida ? 'concluida' : '';
        const statusTexto = tarefa.concluida ? '✅ Concluída' : '⏳ Pendente';

        linha.innerHTML = `
            <td><strong>${tarefa.codigo}</strong></td>
            <td class="${classeTexto}">${tarefa.titulo}</td>
            <td>${formatarPrioridade(tarefa.prioridade)}</td>
            <td>${statusTexto}</td>
        `;
        tabelaTarefas.appendChild(linha);
    });
}

// 3. MARCAR UMA TAREFA COMO CONCLUÍDA
document.getElementById('btn-concluir').addEventListener('click', () => {
    const codigoBusca = document.getElementById('codigo-busca').value.trim().toUpperCase();

    if (!codigoBusca) {
        exibirMensagem(mensagemStatus, 'Informe o código da tarefa.', '#dc2626');
        return;
    }

    const tarefa = tarefas.find(t => t.codigo === codigoBusca);

    if (tarefa) {
        tarefa.concluida = true;
        listarTarefas();
        exibirMensagem(mensagemStatus, `Tarefa ${codigoBusca} marcada como concluída!`, '#16a34a');
    } else {
        exibirMensagem(mensagemStatus, 'Tarefa não encontrada.', '#dc2626');
    }
});

// 4. ALTERAR A PRIORIDADE DE UMA TAREFA
document.getElementById('btn-alterar-prioridade').addEventListener('click', () => {
    const codigoBusca = document.getElementById('codigo-busca').value.trim().toUpperCase();
    const novaPrioridade = parseInt(document.getElementById('nova-prioridade').value);

    if (!codigoBusca) {
        exibirMensagem(mensagemStatus, 'Informe o código da tarefa.', '#dc2626');
        return;
    }

    // Validação da nova prioridade entre 1 e 3
    if (isNaN(novaPrioridade) || novaPrioridade < 1 || novaPrioridade > 3) {
        exibirMensagem(mensagemStatus, 'Erro: A nova prioridade deve ser entre 1 (Alta) e 3 (Baixa).', '#dc2626');
        return;
    }

    const tarefa = tarefas.find(t => t.codigo === codigoBusca);

    if (tarefa) {
        tarefa.prioridade = novaPrioridade;
        listarTarefas();
        exibirMensagem(mensagemStatus, `Prioridade da tarefa ${codigoBusca} alterada para ${novaPrioridade}!`, '#16a34a');
    } else {
        exibirMensagem(mensagemStatus, 'Tarefa não encontrada.', '#dc2626');
    }
});

// Inicializa a tabela vazia
listarTarefas();