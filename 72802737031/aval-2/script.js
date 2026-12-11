
let tarefas = [];

// CADASTRAR NOVA TAREFA
function cadastrarTarefa() {

    let codigo = Number(document.getElementById("codigo").value);
    let titulo = document.getElementById("titulo").value.trim();
    let prioridade = Number(document.getElementById("prioridade").value);

    // Validar os campos
    if (!Number.isInteger(codigo) || codigo <= 0) {
        alert("Digite um código válido!");
        return;
    }

    if (titulo.length < 5) {
        alert("O título deve ter no mínimo 5 caracteres!");
        return;
    }

    if (![1, 2, 3].includes(prioridade) ||
        document.getElementById("prioridade").value === "") {
        alert("A prioridade deve ser 1, 2 ou 3!");
        return;
    }

    // Verificar código duplicado
    if (tarefas.some(t => t.codigo === codigo)) {
        alert("Esse código já está cadastrado!");
        return;
    }

    // Adicionar tarefa
    tarefas.push({
        codigo: codigo,
        titulo: titulo,
        prioridade: prioridade,
        concluida: false
    });

    alert("Tarefa cadastrada com sucesso!");

    document.getElementById("codigo").value = "";
    document.getElementById("titulo").value = "";
    document.getElementById("prioridade").value = "";

    listarTarefas();
}

// LISTAR TAREFAS
function listarTarefas() {

    let lista = document.getElementById("listaTarefas");

    lista.innerHTML = "";

    if (tarefas.length === 0) {
        lista.innerHTML = "<p>Nenhuma tarefa cadastrada!</p>";
        return;
    }

    tarefas.forEach(tarefa => {

        lista.innerHTML += `
            <div class="tarefa ${tarefa.concluida ? 'concluida' : 'pendente'}">

                <strong>Código:</strong> ${tarefa.codigo}<br>

                <strong>Título:</strong> ${tarefa.titulo}<br>

                <strong>Prioridade:</strong> ${tarefa.prioridade}
                (${tarefa.prioridade === 1 ? "Alta" :
                  tarefa.prioridade === 2 ? "Média" : "Baixa"})<br>

                <strong>Status:</strong>
                ${tarefa.concluida ? "Concluída" : "Pendente"}

            </div>
        `;

    });
}

// MARCAR TAREFA COMO CONCLUÍDA
function concluirTarefa() {

    let codigo = Number(document.getElementById("codigoAlterar").value);

    let tarefa = tarefas.find(t => t.codigo === codigo);

    if (!tarefa) {
        alert("Tarefa não encontrada!");
        return;
    }

    if (tarefa.concluida) {
        alert("Essa tarefa já foi concluída!");
        return;
    }

    tarefa.concluida = true;

    alert("Tarefa marcada como concluída!");

    listarTarefas();
}

// ALTERAR PRIORIDADE
function alterarPrioridade() {

    let codigo = Number(document.getElementById("codigoAlterar").value);

    let prioridade = Number(document.getElementById("novaPrioridade").value);

    let tarefa = tarefas.find(t => t.codigo === codigo);

    if (!tarefa) {
        alert("Tarefa não encontrada!");
        return;
    }

    if (![1, 2, 3].includes(prioridade) ||
        document.getElementById("novaPrioridade").value === "") {
        alert("A prioridade deve ser 1, 2 ou 3!");
        return;
    }

    tarefa.prioridade = prioridade;

    alert("Prioridade alterada com sucesso!");

    document.getElementById("novaPrioridade").value = "";

    listarTarefas();
}
