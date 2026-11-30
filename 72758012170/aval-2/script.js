
let tarefas = [];

// CADASTRAR NOVA TAREFA
function cadastrarTarefa() {

    let codigo = Number(document.getElementById("codigo").value);

    let titulo = document.getElementById("titulo").value.trim();

    let prioridade = Number(document.getElementById("prioridade").value);

    if (!Number.isInteger(codigo) || codigo <= 0) {
        alert("Informe um código válido!");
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

    if (tarefas.some(t => t.codigo === codigo)) {
        alert("Já existe uma tarefa com esse código!");
        return;
    }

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


// LISTAR TAREFAS CADASTRADAS
function listarTarefas() {

    let tabela = document.getElementById("listaTarefas");

    tabela.innerHTML = "";

    tarefas.forEach(function(tarefa) {

        let linha = tabela.insertRow();

        linha.insertCell(0).textContent = tarefa.codigo;

        linha.insertCell(1).textContent = tarefa.titulo;

        let prioridadeTexto = {
            1: "Alta",
            2: "Média",
            3: "Baixa"
        };

        linha.insertCell(2).textContent =
            prioridadeTexto[tarefa.prioridade];

        let status = linha.insertCell(3);

        status.textContent = tarefa.concluida
            ? "Concluída"
            : "Pendente";

        status.className = tarefa.concluida
            ? "concluida"
            : "pendente";
    });
}


// MARCAR TAREFA COMO CONCLUÍDA
function concluirTarefa() {

    let codigo = Number(
        document.getElementById("codigoAlterar").value
    );

    let tarefa = tarefas.find(t => t.codigo === codigo);

    if (tarefa) {

        tarefa.concluida = true;

        alert("Tarefa marcada como concluída!");

        listarTarefas();

    } else {

        alert("Tarefa não encontrada!");

    }
}


// ALTERAR PRIORIDADE DA TAREFA
function alterarPrioridade() {

    let codigo = Number(
        document.getElementById("codigoAlterar").value
    );

    let novaPrioridade = Number(
        document.getElementById("novaPrioridade").value
    );

    if (![1, 2, 3].includes(novaPrioridade)) {
        alert("Selecione uma prioridade válida!");
        return;
    }

    let tarefa = tarefas.find(t => t.codigo === codigo);

    if (tarefa) {

        tarefa.prioridade = novaPrioridade;

        alert("Prioridade alterada com sucesso!");

        listarTarefas();

    } else {

        alert("Tarefa não encontrada!");

    }
}
