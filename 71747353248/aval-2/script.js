
// Array para armazenar as tarefas
let tarefas = [];

// Função para cadastrar tarefa
function cadastrarTarefa() {

    let codigo = Number(document.getElementById("codigo").value);

    let titulo = document.getElementById("titulo").value.trim();

    let prioridade = Number(document.getElementById("prioridade").value);

    // Validar campos
    if (!Number.isInteger(codigo) || codigo <= 0 ||
        titulo.length < 5 ||
        ![1, 2, 3].includes(prioridade)) {

        alert("Preencha os campos corretamente!");
        alert("O título deve ter no mínimo 5 caracteres.");
        alert("A prioridade deve ser de 1 a 3.");

        return;
    }

    // Verificar código duplicado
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

    // Adicionar tarefa ao array
    tarefas.push(tarefa);

    alert("Tarefa cadastrada com sucesso!");

    // Limpar campos
    document.getElementById("codigo").value = "";
    document.getElementById("titulo").value = "";
    document.getElementById("prioridade").value = "";

    listarTarefas();
}


// Função para listar tarefas
function listarTarefas() {

    let lista = document.getElementById("listaTarefas");

    lista.innerHTML = "";

    if (tarefas.length === 0) {
        lista.innerHTML = "<p>Nenhuma tarefa cadastrada.</p>";
        return;
    }

    tarefas.forEach(function(tarefa) {

        let status = tarefa.concluida
            ? "Concluída"
            : "Pendente";

        let prioridadeTexto = {
            1: "Alta",
            2: "Média",
            3: "Baixa"
        };

        lista.innerHTML += `
            <div class="tarefa ${tarefa.concluida ? 'concluida' : ''}">

                <p><strong>Código:</strong> ${tarefa.codigo}</p>

                <p><strong>Título:</strong> ${tarefa.titulo}</p>

                <p><strong>Prioridade:</strong>
                ${tarefa.prioridade} - ${prioridadeTexto[tarefa.prioridade]}</p>

                <p class="status">
                <strong>Status:</strong> ${status}
                </p>

            </div>
        `;

    });
}


// Função para concluir tarefa
function concluirTarefa() {

    let codigo = Number(document.getElementById("codigoAlterar").value);

    let tarefa = tarefas.find(t => t.codigo === codigo);

    if (!tarefa) {
        alert("Tarefa não encontrada!");
        return;
    }

    if (tarefa.concluida) {
        alert("Esta tarefa já está concluída!");
        return;
    }

    tarefa.concluida = true;

    alert("Tarefa marcada como concluída!");

    listarTarefas();
}


// Função para alterar prioridade
function alterarPrioridade() {

    let codigo = Number(document.getElementById("codigoAlterar").value);

    let novaPrioridade = Number(document.getElementById("novaPrioridade").value);

    if (![1, 2, 3].includes(novaPrioridade)) {
        alert("A prioridade deve ser 1, 2 ou 3!");
        return;
    }

    let tarefa = tarefas.find(t => t.codigo === codigo);

    if (!tarefa) {
        alert("Tarefa não encontrada!");
        return;
    }

    tarefa.prioridade = novaPrioridade;

    alert("Prioridade alterada com sucesso!");

    document.getElementById("novaPrioridade").value = "";

    listarTarefas();
}
