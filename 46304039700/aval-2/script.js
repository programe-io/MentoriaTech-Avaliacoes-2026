
let tarefas = [];

function cadastrarTarefa() {

    const codigo = document.getElementById("codigo").value.trim();
    const titulo = document.getElementById("titulo").value.trim();
    const prioridade = Number(document.getElementById("prioridade").value);

    // Validar campos vazios
    if (!codigo || !titulo || !document.getElementById("prioridade").value) {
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
        alert("Esse código já está cadastrado!");
        return;
    }

    const tarefa = {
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

    const lista = document.getElementById("listaTarefas");

    lista.innerHTML = "";

    tarefas.forEach((tarefa, index) => {

        let nomePrioridade = "";
        let classe = "";

        if (tarefa.prioridade === 1) {
            nomePrioridade = "Alta";
            classe = "prioridade-alta";
        } else if (tarefa.prioridade === 2) {
            nomePrioridade = "Média";
            classe = "prioridade-media";
        } else {
            nomePrioridade = "Baixa";
            classe = "prioridade-baixa";
        }

        lista.innerHTML += `
            <div class="tarefa ${tarefa.concluida ? 'finalizada' : ''}">

                <h3>${tarefa.titulo}</h3>

                <p>Código: ${tarefa.codigo}</p>

                <p class="${classe}">
                    Prioridade: ${nomePrioridade}
                </p>

                <p>
                    Status: ${tarefa.concluida ? 'Concluída' : 'Pendente'}
                </p>

                <div class="acoes">

                    <button class="concluir"
                    onclick="concluirTarefa(${index})"
                    ${tarefa.concluida ? 'disabled' : ''}>
                        Concluir
                    </button>

                    <button class="alterar"
                    onclick="alterarPrioridade(${index})">
                        Alterar Prioridade
                    </button>

                </div>
            </div>
        `;
    });

    document.getElementById("total").textContent = tarefas.length;

    document.getElementById("concluidas").textContent =
        tarefas.filter(t => t.concluida).length;
}


// Marcar tarefa como concluída
function concluirTarefa(index) {

    tarefas[index].concluida = true;

    alert("Tarefa concluída com sucesso!");

    listarTarefas();
}


// Alterar prioridade
function alterarPrioridade(index) {

    const novaPrioridade = prompt(
        "Digite a nova prioridade:\n1 - Alta\n2 - Média\n3 - Baixa"
    );

    if (novaPrioridade === null) {
        return;
    }

    const prioridade = Number(novaPrioridade);

    if (!["1", "2", "3"].includes(novaPrioridade.trim())) {
        alert("Prioridade inválida! Digite 1, 2 ou 3.");
        return;
    }

    tarefas[index].prioridade = prioridade;

    alert("Prioridade alterada com sucesso!");

    listarTarefas();
}


// Limpar campos
function limparCampos() {

    document.getElementById("codigo").value = "";
    document.getElementById("titulo").value = "";
    document.getElementById("prioridade").value = "";

}
