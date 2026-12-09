
let tarefas = [];

// Cadastrar uma nova tarefa
function cadastrarTarefa() {

    let codigo = Number(document.getElementById("codigo").value);
    let titulo = document.getElementById("titulo").value.trim();
    let prioridade = Number(document.getElementById("prioridade").value);

    // Validar campos
    if (!codigo || titulo.length < 5 || ![1, 2, 3].includes(prioridade)) {
        alert("Preencha os campos corretamente!\nO título deve ter no mínimo 5 caracteres e a prioridade deve ser 1, 2 ou 3.");
        return;
    }

    // Verificar código duplicado
    if (tarefas.some(t => t.codigo === codigo)) {
        alert("Esse código já está cadastrado!");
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

    limparCampos();
    listarTarefas();

    document.getElementById("mensagem").innerText =
        "Tarefa cadastrada com sucesso!";
}

// Listar tarefas cadastradas
function listarTarefas() {

    let tabela = document.getElementById("listaTarefas");

    tabela.innerHTML = "";

    tarefas.forEach((tarefa, indice) => {

        let status = tarefa.concluida ? "Concluída" : "Pendente";

        let classe = tarefa.concluida ? "concluida" : "pendente";

        let prioridadeTexto = "";

        if (tarefa.prioridade === 1) {
            prioridadeTexto = "Alta";
        } else if (tarefa.prioridade === 2) {
            prioridadeTexto = "Média";
        } else {
            prioridadeTexto = "Baixa";
        }

        tabela.innerHTML += `
            <tr>
                <td>${tarefa.codigo}</td>
                <td>${tarefa.titulo}</td>
                <td>${tarefa.prioridade} - ${prioridadeTexto}</td>
                <td class="${classe}">${status}</td>

                <td>
                    <button onclick="marcarConcluida(${indice})">
                        Concluir
                    </button>

                    <button onclick="alterarPrioridade(${indice})">
                        Alterar Prioridade
                    </button>
                </td>
            </tr>
        `;

    });
}

// Marcar tarefa como concluída
function marcarConcluida(indice) {

    tarefas[indice].concluida = true;

    listarTarefas();

    alert("Tarefa marcada como concluída!");
}

// Alterar prioridade da tarefa
function alterarPrioridade(indice) {

    let novaPrioridade = Number(
        prompt("Digite a nova prioridade:\n1 - Alta\n2 - Média\n3 - Baixa")
    );

    if (![1, 2, 3].includes(novaPrioridade)) {
        alert("Prioridade inválida! Digite 1, 2 ou 3.");
        return;
    }

    tarefas[indice].prioridade = novaPrioridade;

    listarTarefas();

    alert("Prioridade alterada com sucesso!");
}

// Limpar os campos
function limparCampos() {

    document.getElementById("codigo").value = "";
    document.getElementById("titulo").value = "";
    document.getElementById("prioridade").value = "";

}
