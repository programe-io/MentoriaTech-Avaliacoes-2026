
let tarefas = [];

// Cadastrar nova tarefa
function cadastrarTarefa() {

    let codigo = document.getElementById("codigo").value;
    let titulo = document.getElementById("titulo").value;
    let prioridade = document.getElementById("prioridade").value;

    // Validar campos vazios
    if (codigo === "" || titulo === "" || prioridade === "") {
        alert("Preencha todos os campos!");
        return;
    }

    // Validar título
    if (titulo.trim().length < 5) {
        alert("O título deve ter no mínimo 5 caracteres!");
        return;
    }

    // Validar prioridade
    if (prioridade < 1 || prioridade > 3) {
        alert("A prioridade deve ser entre 1 e 3!");
        return;
    }

    // Verificar código repetido
    let existe = tarefas.find(t => t.codigo === codigo);

    if (existe) {
        alert("Este código já está cadastrado!");
        return;
    }

    // Criar objeto da tarefa
    let tarefa = {
        codigo: codigo,
        titulo: titulo.trim(),
        prioridade: Number(prioridade),
        concluida: false
    };

    tarefas.push(tarefa);

    alert("Tarefa cadastrada com sucesso!");

    // Limpar campos
    document.getElementById("codigo").value = "";
    document.getElementById("titulo").value = "";
    document.getElementById("prioridade").value = "";

    listarTarefas();
}


// Listar tarefas cadastradas
function listarTarefas() {

    let lista = document.getElementById("listaTarefas");

    lista.innerHTML = "";

    if (tarefas.length === 0) {
        lista.innerHTML = "<p>Nenhuma tarefa cadastrada.</p>";
        return;
    }

    tarefas.forEach(tarefa => {

        let status = tarefa.concluida ? "Concluída" : "Pendente";

        let prioridadeTexto = "";

        if (tarefa.prioridade === 1) {
            prioridadeTexto = "Alta";
        } else if (tarefa.prioridade === 2) {
            prioridadeTexto = "Média";
        } else {
            prioridadeTexto = "Baixa";
        }

        lista.innerHTML += `
            <div class="tarefa ${tarefa.concluida ? 'concluida' : ''}">

                <strong>Código:</strong> ${tarefa.codigo}<br>

                <strong>Título:</strong> ${tarefa.titulo}<br>

                <strong>Prioridade:</strong> ${prioridadeTexto}<br>

                <strong>Status:</strong> ${status}<br>

                ${!tarefa.concluida ? `
                    <button onclick="concluirTarefa('${tarefa.codigo}')">
                        Marcar como Concluída
                    </button>
                ` : ""}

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

    let codigo = document.getElementById("codigoAlterar").value;

    let novaPrioridade = document.getElementById("novaPrioridade").value;

    let tarefa = tarefas.find(t => t.codigo === codigo);

    if (!tarefa) {
        alert("Tarefa não encontrada!");
        return;
    }

    if (novaPrioridade === "") {
        alert("Selecione uma prioridade!");
        return;
    }

    if (novaPrioridade < 1 || novaPrioridade > 3) {
        alert("A prioridade deve ser entre 1 e 3!");
        return;
    }

    tarefa.prioridade = Number(novaPrioridade);

    alert("Prioridade alterada com sucesso!");

    document.getElementById("codigoAlterar").value = "";
    document.getElementById("novaPrioridade").value = "";

    listarTarefas();
}
