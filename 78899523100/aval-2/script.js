
let tarefas = [];

function cadastrarTarefa() {

    let codigo = Number(document.getElementById("codigo").value);
    let titulo = document.getElementById("titulo").value.trim();
    let prioridade = Number(document.getElementById("prioridade").value);

    // Validar os dados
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

    if (tarefas.some(t => t.codigo === codigo)) {
        alert("Esse código já está cadastrado!");
        return;
    }

    // Criar nova tarefa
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

    listarTarefas();
}

// Listar tarefas
function listarTarefas() {

    let lista = document.getElementById("listaTarefas");

    lista.innerHTML = "";

    tarefas.forEach((tarefa, index) => {

        let status = tarefa.concluida
            ? "Concluída"
            : "Pendente";

        let classe = tarefa.concluida
            ? "concluida"
            : "pendente";

        let nomePrioridade = {
            1: "Alta 🔴",
            2: "Média 🟡",
            3: "Baixa 🟢"
        };

        lista.innerHTML += `
            <tr>
                <td>${tarefa.codigo}</td>
                <td>${tarefa.titulo}</td>
                <td>${nomePrioridade[tarefa.prioridade]}</td>
                <td class="${classe}">${status}</td>

                <td>
                    <button class="concluir"
                        onclick="concluirTarefa(${index})">
                        Concluir
                    </button>

                    <button class="alterar"
                        onclick="alterarPrioridade(${index})">
                        Alterar Prioridade
                    </button>
                </td>
            </tr>
        `;
    });
}

// Marcar tarefa como concluída
function concluirTarefa(index) {

    if (tarefas[index].concluida) {
        alert("Essa tarefa já foi concluída!");
        return;
    }

    tarefas[index].concluida = true;

    alert("Tarefa concluída com sucesso!");

    listarTarefas();
}

// Alterar prioridade
function alterarPrioridade(index) {

    let novaPrioridade = prompt(
        "Digite a nova prioridade:\n1 - Alta\n2 - Média\n3 - Baixa"
    );

    if (novaPrioridade === null || novaPrioridade.trim() === "") {
        return;
    }

    novaPrioridade = Number(novaPrioridade);

    if (!Number.isInteger(novaPrioridade) ||
        novaPrioridade < 1 || novaPrioridade > 3) {

        alert("Prioridade inválida! Escolha 1, 2 ou 3.");
        return;
    }

    tarefas[index].prioridade = novaPrioridade;

    alert("Prioridade alterada com sucesso!");

    listarTarefas();
}
