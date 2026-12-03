
let tarefas = [];

function cadastrarTarefa() {

    let codigo = document.getElementById("codigo").value.trim();
    let titulo = document.getElementById("titulo").value.trim();

    let prioridade = Number(
        document.getElementById("prioridade").value
    );

    // Validar campos
    if (codigo === "" || titulo === "") {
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

    // Criar objeto tarefa
    let tarefa = {
        codigo: codigo,
        titulo: titulo,
        prioridade: prioridade,
        concluida: false
    };

    // Adicionar tarefa
    tarefas.push(tarefa);

    alert("Tarefa cadastrada com sucesso!");

    limparCampos();
    listarTarefas();
}


// Listar tarefas cadastradas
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

        let prioridadeTexto = {
            1: "Alta",
            2: "Média",
            3: "Baixa"
        };

        tabela.innerHTML += `
            <tr>
                <td>${tarefa.codigo}</td>
                <td>${tarefa.titulo}</td>
                <td>${prioridadeTexto[tarefa.prioridade]}</td>

                <td class="${classe}">
                    ${status}
                </td>

                <td>
                    <button onclick="concluirTarefa(${index})">
                        Concluir
                    </button>

                    <button onclick="alterarPrioridade(${index})">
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
        alert("Esta tarefa já foi concluída!");
        return;
    }

    tarefas[index].concluida = true;

    alert("Tarefa marcada como concluída!");

    listarTarefas();
}


// Alterar prioridade da tarefa
function alterarPrioridade(index) {

    let novaPrioridade = prompt(
        "Digite a nova prioridade:\n1 - Alta\n2 - Média\n3 - Baixa"
    );

    if (novaPrioridade === null) {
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


// Limpar campos do formulário
function limparCampos() {

    document.getElementById("codigo").value = "";
    document.getElementById("titulo").value = "";
    document.getElementById("prioridade").value = "1";
}