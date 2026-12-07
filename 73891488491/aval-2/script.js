
let tarefas = [];

function cadastrar() {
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

    if (prioridade < 1 || prioridade > 3) {
        alert("A prioridade deve ser entre 1 e 3!");
        return;
    }

    // Verificar código repetido
    if (tarefas.some(t => t.codigo === codigo)) {
        alert("Esse código já está cadastrado!");
        return;
    }

    // Cadastrar tarefa
    tarefas.push({
        codigo: codigo,
        titulo: titulo,
        prioridade: prioridade,
        concluida: false
    });

    alert("Tarefa cadastrada com sucesso!");

    document.getElementById("codigo").value = "";
    document.getElementById("titulo").value = "";

    listar();
}

// Listar tarefas
function listar() {
    let lista = document.getElementById("lista");

    if (tarefas.length === 0) {
        lista.innerHTML = "Nenhuma tarefa cadastrada.";
        return;
    }

    lista.innerHTML = "";

    tarefas.forEach(t => {
        lista.innerHTML += `
            <div class="tarefa">
                <strong>Código:</strong> ${t.codigo}<br>
                <strong>Título:</strong> ${t.titulo}<br>
                <strong>Prioridade:</strong> ${t.prioridade}<br>
                <strong>Status:</strong>
                ${t.concluida ? "Concluída" : "Pendente"}
            </div>
        `;
    });
}

// Marcar tarefa como concluída
function concluir() {
    let codigo = Number(prompt("Digite o código da tarefa:"));

    let tarefa = tarefas.find(t => t.codigo === codigo);

    if (tarefa) {
        tarefa.concluida = true;

        alert("Tarefa marcada como concluída!");
        listar();
    } else {
        alert("Tarefa não encontrada!");
    }
}

// Alterar prioridade
function alterarPrioridade() {
    let codigo = Number(prompt("Digite o código da tarefa:"));

    let tarefa = tarefas.find(t => t.codigo === codigo);

    if (tarefa) {
        let novaPrioridade = Number(
            prompt("Digite a nova prioridade:\n1 - Alta\n2 - Média\n3 - Baixa")
        );

        if (!Number.isInteger(novaPrioridade) ||
            novaPrioridade < 1 || novaPrioridade > 3) {
            alert("Prioridade inválida!");
            return;
        }

        tarefa.prioridade = novaPrioridade;

        alert("Prioridade alterada com sucesso!");
        listar();
    } else {
        alert("Tarefa não encontrada!");
    }
}
