
let tarefas = [];

function cadastrarTarefa() {

    let codigo = document.getElementById("codigo").value;
    let titulo = document.getElementById("titulo").value.trim();
    let prioridade = document.getElementById("prioridade").value;

    // Validação dos campos
    if (codigo === "" || titulo === "" || prioridade === "") {
        alert("Preencha todos os campos!");
        return;
    }

    // Título com mínimo de 5 caracteres
    if (titulo.length < 5) {
        alert("O título deve ter no mínimo 5 caracteres!");
        return;
    }

    // Prioridade entre 1 e 3
    if (![1, 2, 3].includes(Number(prioridade))) {
        alert("Prioridade inválida!");
        return;
    }

    // Verificar código duplicado
    if (tarefas.some(t => t.codigo === codigo)) {
        alert("Código já cadastrado!");
        return;
    }

    tarefas.push({
        codigo: codigo,
        titulo: titulo,
        prioridade: Number(prioridade),
        status: "Pendente"
    });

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

    tarefas.forEach(tarefa => {

        tabela.innerHTML += `
            <tr>
                <td>${tarefa.codigo}</td>
                <td>${tarefa.titulo}</td>
                <td>${tarefa.prioridade}</td>
                <td class="${tarefa.status === 'Concluída' ? 'concluida' : ''}">
                    ${tarefa.status}
                </td>
            </tr>
        `;

    });
}

// Marcar tarefa como concluída
function concluirTarefa() {

    let codigo = document.getElementById("codigoAlterar").value;

    let tarefa = tarefas.find(t => t.codigo === codigo);

    if (!tarefa) {
        alert("Tarefa não encontrada!");
        return;
    }

    tarefa.status = "Concluída";

    alert("Tarefa concluída com sucesso!");

    listarTarefas();
}

// Alterar prioridade
function alterarPrioridade() {

    let codigo = document.getElementById("codigoAlterar").value;

    let prioridade = document.getElementById("novaPrioridade").value;

    let tarefa = tarefas.find(t => t.codigo === codigo);

    if (!tarefa) {
        alert("Tarefa não encontrada!");
        return;
    }

    if (![1, 2, 3].includes(Number(prioridade))) {
        alert("Selecione uma prioridade válida!");
        return;
    }

    tarefa.prioridade = Number(prioridade);

    alert("Prioridade alterada com sucesso!");

    listarTarefas();

    document.getElementById("novaPrioridade").value = "";
}
