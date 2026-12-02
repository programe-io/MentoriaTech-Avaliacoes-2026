
let tarefas = [];

function cadastrarTarefa() {

    let codigo = Number(document.getElementById("codigo").value);
    let titulo = document.getElementById("titulo").value.trim();
    let prioridade = Number(document.getElementById("prioridade").value);

    // Validar os campos
    if (
        document.getElementById("codigo").value === "" ||
        !titulo ||
        document.getElementById("prioridade").value === ""
    ) {
        alert("Preencha todos os campos!");
        return;
    }

    // Validar título
    if (titulo.length < 5) {
        alert("O título deve ter no mínimo 5 caracteres!");
        return;
    }

    // Validar prioridade
    if (![1, 2, 3].includes(prioridade)) {
        alert("A prioridade deve ser 1, 2 ou 3!");
        return;
    }

    // Verificar código duplicado
    if (tarefas.some(t => t.codigo === codigo)) {
        alert("Este código já está cadastrado!");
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

    limparCampos();
    listarTarefas();
}

// Listar tarefas
function listarTarefas() {

    let tabela = document.getElementById("listaTarefas");

    tabela.innerHTML = "";

    tarefas.forEach((tarefa, index) => {

        let status = tarefa.concluida
            ? "Concluída"
            : "Pendente";

        let classe = tarefa.concluida
            ? "concluida"
            : "pendente";

        let nomePrioridade = {
            1: "Alta",
            2: "Média",
            3: "Baixa"
        };

        tabela.innerHTML += `
            <tr>
                <td>${tarefa.codigo}</td>
                <td>${tarefa.titulo}</td>
                <td>${tarefa.prioridade} - ${nomePrioridade[tarefa.prioridade]}</td>
                <td class="${classe}">${status}</td>

                <td>
                    <button class="concluir"
                        onclick="concluirTarefa(${index})">
                        Concluir
                    </button>

                    <button class="alterar"
                        onclick="alterarPrioridade(${index})">
                        Alterar prioridade
                    </button>
                </td>
            </tr>
        `;
    });
}

// Marcar tarefa como concluída
function concluirTarefa(index) {

    if (tarefas[index].concluida) {
        alert("Esta tarefa já foi concluída!");
        return;
    }

    tarefas[index].concluida = true;

    alert("Tarefa marcada como concluída!");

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

    if (![1, 2, 3].includes(novaPrioridade)) {
        alert("Prioridade inválida! Digite 1, 2 ou 3.");
        return;
    }

    tarefas[index].prioridade = novaPrioridade;

    alert("Prioridade alterada com sucesso!");

    listarTarefas();
}

// Limpar campos
function limparCampos() {

    document.getElementById("codigo").value = "";
    document.getElementById("titulo").value = "";
    document.getElementById("prioridade").value = "";
}
