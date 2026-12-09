
let tarefas = [];

function cadastrarTarefa() {

    let codigo = document.getElementById("codigo").value.trim();
    let titulo = document.getElementById("titulo").value.trim();
    let prioridade = document.getElementById("prioridade").value;

    if (codigo === "" || titulo.length < 5 || prioridade === "") {
        alert("Preencha os campos corretamente! O título deve ter no mínimo 5 caracteres.");
        return;
    }

    if (tarefas.some(t => t.codigo === codigo)) {
        alert("Código já cadastrado!");
        return;
    }

    tarefas.push({
        codigo: codigo,
        titulo: titulo,
        prioridade: Number(prioridade),
        concluida: false
    });

    alert("Tarefa cadastrada com sucesso!");

    limparCampos();
    listarTarefas();
}

function listarTarefas() {

    let lista = document.getElementById("listaTarefas");

    lista.innerHTML = "";

    tarefas.forEach((tarefa, indice) => {

        let status = tarefa.concluida ? "Concluída" : "Pendente";

        lista.innerHTML += `
            <div class="tarefa">

                <strong>Código:</strong> ${tarefa.codigo}<br>

                <strong>Título:</strong> ${tarefa.titulo}<br>

                <strong>Prioridade:</strong> ${tarefa.prioridade}<br>

                <strong>Status:</strong>
                <span class="${tarefa.concluida ? 'concluida' : ''}">
                    ${status}
                </span>

                <br>

                <button class="status"
                    onclick="concluirTarefa(${indice})">
                    Marcar como concluída
                </button>

                <button class="alterar"
                    onclick="alterarPrioridade(${indice})">
                    Alterar prioridade
                </button>

            </div>
        `;
    });
}

function concluirTarefa(indice) {

    tarefas[indice].concluida = true;

    alert("Tarefa marcada como concluída!");

    listarTarefas();
}

function alterarPrioridade(indice) {

    let novaPrioridade = prompt(
        "Digite a nova prioridade:\n1 - Alta\n2 - Média\n3 - Baixa"
    );

    if (novaPrioridade === null) {
        return;
    }

    if (!["1", "2", "3"].includes(novaPrioridade)) {
        alert("Prioridade inválida! Digite 1, 2 ou 3.");
        return;
    }

    tarefas[indice].prioridade = Number(novaPrioridade);

    alert("Prioridade alterada com sucesso!");

    listarTarefas();
}

function limparCampos() {

    document.getElementById("codigo").value = "";
    document.getElementById("titulo").value = "";
    document.getElementById("prioridade").value = "";

}
