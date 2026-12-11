
let tarefas = [];

function cadastrarTarefa() {

    let codigo = document.getElementById("codigo").value;
    let titulo = document.getElementById("titulo").value;
    let prioridade = Number(document.getElementById("prioridade").value);

    // Validar os campos
    if (codigo.trim() === "") {
        alert("Informe o código da tarefa!");
        return;
    }

    if (titulo.trim().length < 5) {
        alert("O título deve ter no mínimo 5 caracteres!");
        return;
    }

    if (![1, 2, 3].includes(prioridade)) {
        alert("A prioridade deve ser entre 1 e 3!");
        return;
    }

    // Verificar código duplicado
    if (tarefas.some(t => t.codigo === codigo)) {
        alert("Esse código já está cadastrado!");
        return;
    }

    // Criar nova tarefa
    let tarefa = {
        codigo: codigo,
        titulo: titulo,
        prioridade: prioridade,
        concluida: false
    };

    tarefas.push(tarefa);

    alert("Tarefa cadastrada com sucesso!");

    listarTarefas();

    document.getElementById("codigo").value = "";
    document.getElementById("titulo").value = "";
    document.getElementById("prioridade").value = "";
}


// Listar tarefas
function listarTarefas() {

    let tabela = document.getElementById("listaTarefas");

    tabela.innerHTML = "";

    tarefas.forEach((tarefa, index) => {

        tabela.innerHTML += `
            <tr>
                <td>${tarefa.codigo}</td>
                <td>${tarefa.titulo}</td>
                <td>${tarefa.prioridade}</td>

                <td class="${tarefa.concluida ? 'concluida' : 'pendente'}">
                    ${tarefa.concluida ? 'Concluída' : 'Pendente'}
                </td>

                <td>
                    <button onclick="concluirTarefa(${index})">
                        Concluir
                    </button>

                    <button onclick="alterarPrioridade(${index})">
                        Alterar Prioridade
                    </button>
                </td>
            </tr>
        `;
    });
}


// Marcar tarefa como concluída
function concluirTarefa(index) {

    tarefas[index].concluida = true;

    alert("Tarefa concluída!");

    listarTarefas();
}


// Alterar prioridade
function alterarPrioridade(index) {

    let novaPrioridade = Number(
        prompt("Digite a nova prioridade (1 - Alta, 2 - Média, 3 - Baixa):")
    );

    if (![1, 2, 3].includes(novaPrioridade)) {
        alert("Prioridade inválida! Digite 1, 2 ou 3.");
        return;
    }

    tarefas[index].prioridade = novaPrioridade;

    alert("Prioridade alterada com sucesso!");

    listarTarefas();
}
