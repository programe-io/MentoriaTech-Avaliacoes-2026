
let tarefas = [];

// CADASTRAR UMA NOVA TAREFA
document.getElementById("formTarefa").addEventListener("submit", function(event) {

    event.preventDefault();

    let codigo = Number(document.getElementById("codigo").value);
    let titulo = document.getElementById("titulo").value.trim();
    let prioridade = Number(document.getElementById("prioridade").value);

    // VALIDAR TÍTULO
    if (titulo.length < 5) {
        alert("O título deve ter no mínimo 5 caracteres!");
        return;
    }

    // VALIDAR PRIORIDADE
    if (prioridade < 1 || prioridade > 3 || !Number.isInteger(prioridade)) {
        alert("A prioridade deve ser entre 1 e 3!");
        return;
    }

    // VERIFICAR CÓDIGO DUPLICADO
    if (tarefas.some(tarefa => tarefa.codigo === codigo)) {
        alert("Já existe uma tarefa com esse código!");
        return;
    }

    // CRIAR OBJETO DA TAREFA
    let tarefa = {
        codigo: codigo,
        titulo: titulo,
        prioridade: prioridade,
        concluida: false
    };

    tarefas.push(tarefa);

    listarTarefas();

    document.getElementById("formTarefa").reset();

    alert("Tarefa cadastrada com sucesso!");

});


// LISTAR AS TAREFAS CADASTRADAS
function listarTarefas() {

    let tabela = document.getElementById("listaTarefas");

    tabela.innerHTML = "";

    tarefas.forEach((tarefa, index) => {

        let linha = tabela.insertRow();

        let status = tarefa.concluida
            ? "Concluída"
            : "Pendente";

        let classe = tarefa.concluida
            ? "concluida"
            : "pendente";

        let nomePrioridade = "";

        if (tarefa.prioridade === 1) {
            nomePrioridade = "Alta";
        } else if (tarefa.prioridade === 2) {
            nomePrioridade = "Média";
        } else {
            nomePrioridade = "Baixa";
        }

        linha.innerHTML = `
            <td>${tarefa.codigo}</td>
            <td>${tarefa.titulo}</td>
            <td>${tarefa.prioridade} - ${nomePrioridade}</td>
            <td class="${classe}">${status}</td>

            <td>
                <button class="btn-concluir"
                    onclick="concluirTarefa(${index})">
                    Concluir
                </button>

                <button class="btn-prioridade"
                    onclick="alterarPrioridade(${index})">
                    Alterar Prioridade
                </button>
            </td>
        `;

    });

}


// MARCAR TAREFA COMO CONCLUÍDA
function concluirTarefa(index) {

    if (tarefas[index].concluida) {
        alert("Essa tarefa já está concluída!");
        return;
    }

    tarefas[index].concluida = true;

    listarTarefas();

    alert("Tarefa marcada como concluída!");

}


// ALTERAR PRIORIDADE DA TAREFA
function alterarPrioridade(index) {

    let novaPrioridade = prompt(
        "Digite a nova prioridade:\n" +
        "1 - Alta\n" +
        "2 - Média\n" +
        "3 - Baixa"
    );

    if (novaPrioridade === null || novaPrioridade.trim() === "") {
        return;
    }

    novaPrioridade = Number(novaPrioridade);

    // VALIDAR NOVA PRIORIDADE
    if (!Number.isInteger(novaPrioridade) ||
        novaPrioridade < 1 ||
        novaPrioridade > 3) {

        alert("Prioridade inválida! Digite 1, 2 ou 3.");
        return;
    }

    tarefas[index].prioridade = novaPrioridade;

    listarTarefas();

    alert("Prioridade alterada com sucesso!");

}
