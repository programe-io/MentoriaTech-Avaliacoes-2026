
let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];

// Salvar tarefas
function salvarTarefas() {
    localStorage.setItem("tarefas", JSON.stringify(tarefas));
}

// Validar dados
function validarDadosTarefas(titulo, prioridade) {

    if (titulo.trim().length < 5) {
        alert("O título deve ter no mínimo 5 caracteres!");
        return false;
    }

    if (![1, 2, 3].includes(Number(prioridade))) {
        alert("A prioridade deve ser entre 1 e 3!");
        return false;
    }

    return true;
}

// Cadastrar tarefa
function cadastrarTarefa() {

    let codigo = Number(document.getElementById("codigo").value);
    let titulo = document.getElementById("titulo").value;
    let prioridade = Number(document.getElementById("prioridade").value);

    if (!codigo || !validarDadosTarefas(titulo, prioridade)) {
        if (!codigo) {
            alert("Informe um código válido!");
        }
        return;
    }

    let existe = tarefas.find(t => t.codigo === codigo);

    if (existe) {
        alert("Esse código já está cadastrado!");
        return;
    }

    let tarefa = {
        codigo: codigo,
        titulo: titulo.trim(),
        prioridade: prioridade,
        concluida: false
    };

    tarefas.push(tarefa);

    salvarTarefas();

    alert("Tarefa cadastrada com sucesso!");

    document.getElementById("codigo").value = "";
    document.getElementById("titulo").value = "";

    listarTarefas();
}

// Listar tarefas
function listarTarefas() {

    let lista = document.getElementById("lista");

    lista.innerHTML = "";

    if (tarefas.length === 0) {
        lista.textContent = "Nenhuma tarefa cadastrada.";
        return;
    }

    tarefas.forEach(tarefa => {

        let div = document.createElement("div");

        div.className = tarefa.concluida
            ? "tarefa concluida"
            : "tarefa";

        let titulo = document.createElement("strong");
        titulo.textContent = tarefa.titulo;

        let informacoes = document.createElement("p");
        informacoes.textContent =
            "Código: " + tarefa.codigo +
            " | Prioridade: " + tarefa.prioridade +
            " | Status: " +
            (tarefa.concluida ? "Concluída" : "Pendente");

        div.appendChild(titulo);
        div.appendChild(informacoes);

        lista.appendChild(div);
    });
}

// Marcar tarefa como concluída
function concluirTarefa() {

    let codigo = Number(document.getElementById("codigoConcluir").value);

    if (!codigo) {
        alert("Informe o código da tarefa!");
        return;
    }

    let tarefa = tarefas.find(t => t.codigo === codigo);

    if (tarefa) {

        tarefa.concluida = true;

        salvarTarefas();

        alert("Tarefa marcada como concluída!");

        listarTarefas();

    } else {
        alert("Tarefa não encontrada!");
    }
}

// Alterar prioridade
function alterarPrioridade() {

    let codigo = Number(document.getElementById("codigoAlterar").value);

    let prioridade = Number(document.getElementById("novaPrioridade").value);

    if (!codigo) {
        alert("Informe o código da tarefa!");
        return;
    }

    let tarefa = tarefas.find(t => t.codigo === codigo);

    if (tarefa) {

        tarefa.prioridade = prioridade;

        salvarTarefas();

        alert("Prioridade alterada com sucesso!");

        listarTarefas();

    } else {
        alert("Tarefa não encontrada!");
    }
}

// Mostrar tarefas salvas ao abrir a página
listarTarefas();


















































































