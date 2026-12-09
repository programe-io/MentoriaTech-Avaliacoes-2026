
let tarefas = [];

// CADASTRAR TAREFA
function cadastrarTarefa() {

    let codigo = Number(document.getElementById("codigo").value);
    let titulo = document.getElementById("titulo").value.trim();
    let prioridade = Number(document.getElementById("prioridade").value);

    // Validar código
    if (!Number.isInteger(codigo) || codigo <= 0) {
        alert("Digite um código válido!");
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

    // Verificar código repetido
    let existe = tarefas.find(t => t.codigo === codigo);

    if (existe) {
        alert("Código já cadastrado!");
        return;
    }

    // Criar tarefa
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


// LISTAR TAREFAS
function listarTarefas() {

    let tabela = document.getElementById("listaTarefas");

    tabela.innerHTML = "";

    tarefas.forEach((tarefa, index) => {

        let nivel = "";

        if (tarefa.prioridade === 1) {
            nivel = "Alta";
        } else if (tarefa.prioridade === 2) {
            nivel = "Média";
        } else {
            nivel = "Baixa";
        }

        let status = tarefa.concluida ? "Concluída" : "Pendente";

        let classe = tarefa.concluida ? "concluida" : "pendente";

        tabela.innerHTML += `
            <tr>
                <td>${tarefa.codigo}</td>
                <td>${tarefa.titulo}</td>
                <td>${nivel}</td>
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


// MARCAR COMO CONCLUÍDA
function concluirTarefa(index) {

    if (tarefas[index].concluida) {
        alert("Essa tarefa já foi concluída!");
        return;
    }

    tarefas[index].concluida = true;

    alert("Tarefa concluída com sucesso!");

    listarTarefas();
}


// ALTERAR PRIORIDADE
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

    if (![1, 2, 3].includes(novaPrioridade)) {
        alert("Prioridade inválida! Digite 1, 2 ou 3.");
        return;
    }

    tarefas[index].prioridade = novaPrioridade;

    alert("Prioridade alterada com sucesso!");

    listarTarefas();
}


// LIMPAR CAMPOS
function limparCampos() {

    document.getElementById("codigo").value = "";
    document.getElementById("titulo").value = "";
    document.getElementById("prioridade").value = "";

}
