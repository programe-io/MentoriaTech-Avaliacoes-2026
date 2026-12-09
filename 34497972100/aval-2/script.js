
let tarefas = [];

function cadastrar() {
    let codigo = Number(document.getElementById("codigo").value);
    let titulo = document.getElementById("titulo").value;
    let prioridade = Number(document.getElementById("prioridade").value);

    if (!codigo || titulo.trim().length < 5 ||
        ![1, 2, 3].includes(prioridade)) {
        alert("Verifique os dados! O título deve ter pelo menos 5 caracteres e a prioridade deve ser de 1 a 3.");
        return;
    }

    if (tarefas.some(t => t.codigo === codigo)) {
        alert("Código já cadastrado!");
        return;
    }

    tarefas.push({
        codigo,
        titulo,
        prioridade,
        concluida: false
    });

    alert("Tarefa cadastrada com sucesso!");
}

function listar() {
    let lista = document.getElementById("lista");

    lista.innerHTML = "<h3>Tarefas cadastradas:</h3>";

    if (tarefas.length === 0) {
        lista.innerHTML += "Nenhuma tarefa cadastrada.";
        return;
    }

    tarefas.forEach(t => {
        lista.innerHTML += `
            <div class="tarefa">
                Código: ${t.codigo}<br>
                Título: ${t.titulo}<br>
                Prioridade: ${t.prioridade}<br>
                Status: ${t.concluida ? "Concluída" : "Pendente"}
            </div>
        `;
    });
}

function concluir() {
    let codigo = Number(document.getElementById("codigoAlterar").value);

    let tarefa = tarefas.find(t => t.codigo === codigo);

    if (tarefa) {
        tarefa.concluida = true;
        alert("Tarefa marcada como concluída!");
        listar();
    } else {
        alert("Tarefa não encontrada!");
    }
}

function alterarPrioridade() {
    let codigo = Number(document.getElementById("codigoAlterar").value);
    let prioridade = Number(document.getElementById("novaPrioridade").value);

    let tarefa = tarefas.find(t => t.codigo === codigo);

    if (!tarefa) {
        alert("Tarefa não encontrada!");
        return;
    }

    if (![1, 2, 3].includes(prioridade)) {
        alert("Selecione uma prioridade válida!");
        return;
    }

    tarefa.prioridade = prioridade;

    alert("Prioridade alterada com sucesso!");
    listar();
}
