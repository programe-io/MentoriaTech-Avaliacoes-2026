let tarefas = [];

const formulario = document.getElementById("formTarefa");
const lista = document.getElementById("listaTarefas");

// Cadastrar nova tarefa
formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    let codigo = Number(document.getElementById("codigo").value);
    let titulo = document.getElementById("titulo").value.trim();
    let prioridade = Number(document.getElementById("prioridade").value);

    // Validar título
    if (titulo.length < 5) {
        alert("O título deve ter no mínimo 5 caracteres!");
        return;
    }

    // Validar prioridade
    if (prioridade < 1 || prioridade > 3) {
        alert("A prioridade deve ser entre 1 e 3!");
        return;
    }

    // Verificar código repetido
    if (tarefas.some(t => t.codigo === codigo)) {
        alert("Este código já está cadastrado!");
        return;
    }

    tarefas.push({
        codigo: codigo,
        titulo: titulo,
        prioridade: prioridade,
        concluida: false
    });

    formulario.reset();
    listarTarefas();

    alert("Tarefa cadastrada com sucesso!");
});

// Listar tarefas cadastradas
function listarTarefas() {
    lista.innerHTML = "";

    tarefas.forEach((tarefa, index) => {
        let linha = document.createElement("tr");

        let status = tarefa.concluida
            ? "Concluída"
            : "Pendente";

        let prioridadeTexto = {
            1: "Alta",
            2: "Média",
            3: "Baixa"
        };

        linha.innerHTML = `
            <td>${tarefa.codigo}</td>
            <td>${tarefa.titulo}</td>
            <td>${prioridadeTexto[tarefa.prioridade]}</td>
            <td class="${tarefa.concluida ? 'concluida' : 'pendente'}">
                ${status}
            </td>
            <td>
                <button onclick="concluirTarefa(${index})">
                    Concluir
                </button>

                <button class="alterar" onclick="alterarPrioridade(${index})">
                    Alterar Prioridade
                </button>
            </td>
        `;

        lista.appendChild(linha);
    });
}

// Marcar tarefa como concluída
function concluirTarefa(index) {
    tarefas[index].concluida = true;

    listarTarefas();

    alert("Tarefa marcada como concluída!");
}

// Alterar prioridade da tarefa
function alterarPrioridade(index) {
    let novaPrioridade = Number(
        prompt("Digite a nova prioridade:\n1 - Alta\n2 - Média\n3 - Baixa")
    );

    if ([1, 2, 3].includes(novaPrioridade)) {
        tarefas[index].prioridade = novaPrioridade;

        listarTarefas();

        alert("Prioridade alterada com sucesso!");
    } else {
        alert("Prioridade inválida! Digite 1, 2 ou 3.");
    }
}