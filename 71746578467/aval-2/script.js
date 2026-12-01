
let tarefas = [];

// Cadastrar nova tarefa
function cadastrarTarefa() {

    let codigo = Number(document.getElementById("codigo").value);
    let titulo = document.getElementById("titulo").value.trim();
    let prioridade = document.getElementById("prioridade").value;

    // Validar os campos
    if (!Number.isInteger(codigo) || codigo <= 0) {
        alert("Informe um código válido!");
        return;
    }

    if (titulo.length < 3) {
        alert("O título deve ter no mínimo 3 caracteres!");
        return;
    }

    if (prioridade === "") {
        alert("Selecione uma prioridade!");
        return;
    }

    // Verificar se o código já existe
    let existe = tarefas.find(t => t.codigo === codigo);

    if (existe) {
        alert("Este código já está cadastrado!");
        return;
    }

    // Criar objeto da tarefa
    let tarefa = {
        codigo: codigo,
        titulo: titulo,
        prioridade: prioridade,
        concluida: false
    };

    tarefas.push(tarefa);

    alert("Tarefa cadastrada com sucesso!");

    document.getElementById("codigo").value = "";
    document.getElementById("titulo").value = "";
    document.getElementById("prioridade").value = "";

    listarTarefas();
}

// Listar tarefas cadastradas
function listarTarefas() {

    let resultado = document.getElementById("resultado");

    if (tarefas.length === 0) {
        resultado.innerHTML = "<p>Nenhuma tarefa cadastrada.</p>";
        return;
    }

    resultado.innerHTML = "<h2>Lista de Tarefas</h2>";

    tarefas.forEach(function(tarefa) {

        resultado.innerHTML += `
            <div class="produto">

                <strong>Código:</strong> ${tarefa.codigo}<br>

                <strong>Título:</strong> ${tarefa.titulo}<br>

                <strong>Prioridade:</strong> ${tarefa.prioridade}<br>

                <strong>Status:</strong>

                <span class="${tarefa.concluida ? 'concluida' : 'pendente'}">
                    ${tarefa.concluida ? 'Concluída' : 'Pendente'}
                </span>

                <br>

                ${!tarefa.concluida ?
                `<button onclick="concluirTarefa(${tarefa.codigo})">
                    Marcar como Concluída
                </button>` : ""}

            </div>
        `;
    });
}

// Marcar tarefa como concluída
function concluirTarefa(codigo) {

    let tarefa = tarefas.find(t => t.codigo === codigo);

    if (!tarefa) {
        alert("Tarefa não encontrada!");
        return;
    }

    tarefa.concluida = true;

    alert("Tarefa marcada como concluída!");

    listarTarefas();
}

// Alterar prioridade da tarefa
function alterarPrioridade() {

    let codigo = Number(document.getElementById("codigoAlterar").value);

    let novaPrioridade = document.getElementById("novaPrioridade").value;

    let tarefa = tarefas.find(t => t.codigo === codigo);

    if (!tarefa) {
        alert("Tarefa não encontrada!");
        return;
    }

    if (novaPrioridade === "") {
        alert("Selecione uma nova prioridade!");
        return;
    }

    tarefa.prioridade = novaPrioridade;

    alert("Prioridade alterada com sucesso!");

    document.getElementById("codigoAlterar").value = "";
    document.getElementById("novaPrioridade").value = "";

    listarTarefas();
}
+