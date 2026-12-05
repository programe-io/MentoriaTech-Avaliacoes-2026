
let tarefas = [];

function cadastrarTarefa() {
    const codigo = Number(document.getElementById("codigo").value);
    const titulo = document.getElementById("titulo").value.trim();
    const prioridade = Number(document.getElementById("prioridade").value);

    // Validação dos dados
    if (!Number.isInteger(codigo) || codigo <= 0) {
        alert("Digite um código válido!");
        return;
    }

    if (titulo.length < 5) {
        alert("O título deve ter no mínimo 5 caracteres!");
        return;
    }

    if (![1, 2, 3].includes(prioridade)) {
        alert("A prioridade deve ser 1, 2 ou 3!");
        return;
    }

    // Verifica códigos duplicados
    if (tarefas.some(t => t.codigo === codigo)) {
        alert("Esse código já está cadastrado!");
        return;
    }

    // Cria a tarefa
    const tarefa = {
        codigo: codigo,
        titulo: titulo,
        prioridade: prioridade,
        concluida: false
    };

    tarefas.push(tarefa);

    listarTarefas();

    // Limpa os campos
    document.getElementById("codigo").value = "";
    document.getElementById("titulo").value = "";
    document.getElementById("prioridade").value = "";

    alert("Tarefa cadastrada com sucesso!");
}

// Lista todas as tarefas
function listarTarefas() {
    const tabela = document.getElementById("listaTarefas");

    tabela.innerHTML = "";

    tarefas.forEach(tarefa => {
        tabela.innerHTML += `
            <tr>
                <td>${tarefa.codigo}</td>
                <td>${tarefa.titulo}</td>
                <td>${tarefa.prioridade}</td>

                <td class="${tarefa.concluida ? 'concluida' : 'pendente'}">
                    ${tarefa.concluida ? 'Concluída' : 'Pendente'}
                </td>

                <td>
                    <button class="concluir"
                        onclick="concluirTarefa(${tarefa.codigo})">
                        Concluir
                    </button>

                    <button class="editar"
                        onclick="alterarPrioridade(${tarefa.codigo})">
                        Alterar Prioridade
                    </button>
                </td>
            </tr>
        `;
    });
}

// Marca uma tarefa como concluída
function concluirTarefa(codigo) {
    const tarefa = tarefas.find(t => t.codigo === codigo);

    if (tarefa.concluida) {
        alert("Essa tarefa já foi concluída!");
        return;
    }

    tarefa.concluida = true;

    listarTarefas();

    alert("Tarefa concluída com sucesso!");
}

// Altera a prioridade da tarefa
function alterarPrioridade(codigo) {
    const tarefa = tarefas.find(t => t.codigo === codigo);

    const novaPrioridade = prompt(
        "Digite a nova prioridade:\n1 - Alta\n2 - Média\n3 - Baixa"
    );

    if (novaPrioridade === null) return;

    const prioridade = Number(novaPrioridade);

    if (!["1", "2", "3"].includes(novaPrioridade.trim())) {
        alert("Prioridade inválida! Digite 1, 2 ou 3.");
        return;
    }

    tarefa.prioridade = prioridade;

    listarTarefas();

    alert("Prioridade alterada com sucesso!");
}
