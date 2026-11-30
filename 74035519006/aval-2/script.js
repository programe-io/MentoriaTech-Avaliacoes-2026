
let tarefas = [];

// CADASTRAR UMA NOVA TAREFA
document.getElementById("formTarefa").addEventListener("submit", function(event) {

    event.preventDefault();

    let codigo = Number(document.getElementById("codigo").value);

    let titulo = document.getElementById("titulo").value.trim();

    let prioridade = Number(document.getElementById("prioridade").value);

    // VALIDAR O TÍTULO
    if (titulo.length < 5) {
        alert("O título deve ter no mínimo 5 caracteres!");
        return;
    }

    // VALIDAR A PRIORIDADE
    if (![1, 2, 3].includes(prioridade)) {
        alert("A prioridade deve ser 1, 2 ou 3!");
        return;
    }

    // VERIFICAR CÓDIGO REPETIDO
    if (tarefas.some(t => t.codigo === codigo)) {
        alert("Esse código já está cadastrado!");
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

    let lista = document.getElementById("listaTarefas");

    lista.innerHTML = "";

    tarefas.forEach((tarefa, index) => {

        let linha = document.createElement("tr");

        let nomePrioridade = "";

        if (tarefa.prioridade === 1) {
            nomePrioridade = "Alta";
        } else if (tarefa.prioridade === 2) {
            nomePrioridade = "Média";
        } else {
            nomePrioridade = "Baixa";
        }

        let status = tarefa.concluida
            ? "Concluída"
            : "Pendente";

        linha.innerHTML = `
            <td>${tarefa.codigo}</td>
            <td></td>
            <td>${nomePrioridade}</td>
            <td class="${tarefa.concluida ? 'concluida' : 'pendente'}">
                ${status}
            </td>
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
        `;

        linha.children[1].textContent = tarefa.titulo;

        lista.appendChild(linha);

    });

}


// MARCAR TAREFA COMO CONCLUÍDA
function concluirTarefa(index) {

    if (tarefas[index].concluida) {
        alert("Essa tarefa já foi concluída!");
        return;
    }

    tarefas[index].concluida = true;

    listarTarefas();

    alert("Tarefa marcada como concluída!");

}


// ALTERAR PRIORIDADE DA TAREFA
function alterarPrioridade(index) {

    let novaPrioridade = prompt(
        "Digite a nova prioridade:\n1 - Alta\n2 - Média\n3 - Baixa"
    );

    if (novaPrioridade === null || novaPrioridade.trim() === "") {
        return;
    }

    let prioridade = Number(novaPrioridade);

    // VALIDAR PRIORIDADE
    if (![1, 2, 3].includes(prioridade)) {
        alert("Prioridade inválida! Digite 1, 2 ou 3.");
        return;
    }

    tarefas[index].prioridade = prioridade;

    listarTarefas();

    alert("Prioridade alterada com sucesso!");

}
