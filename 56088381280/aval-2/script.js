
let tarefas = [];

function cadastrarTarefa() {
    let codigo = document.getElementById("codigo").value;
    let titulo = document.getElementById("titulo").value;
    let prioridade = Number(document.getElementById("prioridade").value);

    if (codigo === "" || titulo.trim() === "" || prioridade === 0) {
        alert("Preencha todos os campos!");
        return;
    }

    if (titulo.trim().length < 5) {
        alert("O título deve ter no mínimo 5 caracteres!");
        return;
    }

    if (prioridade < 1 || prioridade > 3) {
        alert("A prioridade deve ser entre 1 e 3!");
        return;
    }

    if (tarefas.some(t => t.codigo === codigo)) {
        alert("Código já cadastrado!");
        return;
    }

    tarefas.push({
        codigo: codigo,
        titulo: titulo,
        prioridade: prioridade,
        status: "Pendente"
    });

    alert("Tarefa cadastrada com sucesso!");

    limparCampos();
    listarTarefas();
}

function listarTarefas() {
    let lista = document.getElementById("listaTarefas");

    lista.innerHTML = "";

    tarefas.forEach((tarefa, index) => {

        let nomePrioridade = "";

        if (tarefa.prioridade === 1) {
            nomePrioridade = "Alta";
        } else if (tarefa.prioridade === 2) {
            nomePrioridade = "Média";
        } else {
            nomePrioridade = "Baixa";
        }

        lista.innerHTML += `
            <tr>
                <td>${tarefa.codigo}</td>
                <td>${tarefa.titulo}</td>
                <td>${nomePrioridade}</td>
                <td>${tarefa.status}</td>

                <td class="acoes">
                    <button class="concluir"
                    onclick="concluirTarefa(${index})">
                    Concluir</button>

                    <button class="alterar"
                    onclick="alterarPrioridade(${index})">
                    Alterar prioridade</button>
                </td>
            </tr>
        `;
    });
}

function concluirTarefa(index) {
    tarefas[index].status = "Concluída";

    listarTarefas();

    alert("Tarefa marcada como concluída!");
}

function alterarPrioridade(index) {
    let novaPrioridade = Number(
        prompt("Digite a nova prioridade:\n1 - Alta\n2 - Média\n3 - Baixa")
    );

    if (![1, 2, 3].includes(novaPrioridade)) {
        alert("Prioridade inválida!");
        return;
    }

    tarefas[index].prioridade = novaPrioridade;

    listarTarefas();

    alert("Prioridade alterada com sucesso!");
}

function limparCampos() {
    document.getElementById("codigo").value = "";
    document.getElementById("titulo").value = "";
    document.getElementById("prioridade").value = "";
}
