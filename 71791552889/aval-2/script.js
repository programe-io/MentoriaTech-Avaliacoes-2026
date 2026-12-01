
let tarefas = [];

// Cadastrar nova tarefa
function cadastrarTarefa() {

    let codigo = Number(document.getElementById("codigo").value);
    let titulo = document.getElementById("titulo").value;
    let prioridade = Number(document.getElementById("prioridade").value);

    if (codigo <= 0 || titulo.length < 5 || prioridade < 1 || prioridade > 3) {
        alert("Preencha os campos corretamente!");
        return;
    }

    let existe = tarefas.find(t => t.codigo === codigo);

    if (existe) {
        alert("Este código já está cadastrado!");
        return;
    }

    tarefas.push({
        codigo: codigo,
        titulo: titulo,
        prioridade: prioridade,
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

    let lista = document.getElementById("listaTarefas");

    lista.innerHTML = "";

    tarefas.forEach(function(tarefa) {

        let prioridadeTexto = "";

        if (tarefa.prioridade === 1) {
            prioridadeTexto = "Alta";
        } else if (tarefa.prioridade === 2) {
            prioridadeTexto = "Média";
        } else {
            prioridadeTexto = "Baixa";
        }

        lista.innerHTML += `
            <tr>
                <td>${tarefa.codigo}</td>
                <td>${tarefa.titulo}</td>
                <td>${prioridadeTexto}</td>
                <td>${tarefa.status}</td>
            </tr>
        `;
    });
}

// Marcar tarefa como concluída
function concluirTarefa() {

    let codigo = Number(document.getElementById("codigoConcluir").value);

    let tarefa = tarefas.find(t => t.codigo === codigo);

    if (!tarefa) {
        alert("Tarefa não encontrada!");
        return;
    }

    tarefa.status = "Concluída";

    alert("Tarefa concluída com sucesso!");

    listarTarefas();

    document.getElementById("codigoConcluir").value = "";
}

// Alterar prioridade
function alterarPrioridade() {

    let codigo = Number(document.getElementById("codigoAlterar").value);
    let prioridade = Number(document.getElementById("novaPrioridade").value);

    if (prioridade < 1 || prioridade > 3) {
        alert("Escolha uma prioridade entre 1 e 3!");
        return;
    }

    let tarefa = tarefas.find(t => t.codigo === codigo);

    if (!tarefa) {
        alert("Tarefa não encontrada!");
        return;
    }

    tarefa.prioridade = prioridade;

    alert("Prioridade alterada com sucesso!");

    listarTarefas();

    document.getElementById("codigoAlterar").value = "";
    document.getElementById("novaPrioridade").value = "";
}
