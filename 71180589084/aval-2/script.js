
let tarefas = [];
let proximoCodigo = 0;

// Validar os dados
function validarDadosDaTarefa(titulo, prioridade) {

    if (titulo.trim().length < 5) {
        throw new Error("O título precisa ter no mínimo 5 caracteres!");
    }

    if (prioridade < 1 || prioridade > 3 || prioridade === "") {
        throw new Error("A prioridade deve ser entre 1 e 3!");
    }
}

// Cadastrar tarefa
function cadastrarTarefa(titulo, prioridade) {

    validarDadosDaTarefa(titulo, prioridade);

    let tarefa = {
        codigo: ++proximoCodigo,
        titulo: titulo,
        prioridade: Number(prioridade),
        status: true
    };

    tarefas.push(tarefa);

    listarTarefas();
}

// Listar tarefas
function listarTarefas() {

    const lista = document.getElementById("listaTarefas");

    lista.innerHTML = "";

    tarefas.forEach(tarefa => {

        let div = document.createElement("div");

        div.className = tarefa.status
            ? "tarefa"
            : "tarefa concluida";

        div.innerHTML = `
            <h3>${tarefa.titulo}</h3>
            <p>Código: ${tarefa.codigo}</p>
            <p>Prioridade: ${tarefa.prioridade}</p>
            <p>Status: ${tarefa.status ? "Em andamento" : "Concluída"}</p>

            <button onclick="concluirTarefa(${tarefa.codigo})">
                Concluir
            </button>

            <button onclick="alterarPrioridade(${tarefa.codigo})">
                Alterar prioridade
            </button>
        `;

        lista.appendChild(div);
    });
}

// Buscar tarefa
function buscarTarefa(codigo) {

    let tarefa = tarefas.find(t => t.codigo === Number(codigo));

    if (!tarefa) {
        throw new Error("Tarefa não encontrada!");
    }

    return tarefa;
}

// Concluir tarefa
function concluirTarefa(codigo) {

    try {

        let tarefa = buscarTarefa(codigo);

        if (!tarefa.status) {
            throw new Error("Essa tarefa já foi concluída!");
        }

        tarefa.status = false;

        listarTarefas();

    } catch (erro) {
        alert(erro.message);
    }
}

// Alterar prioridade
function alterarPrioridade(codigo) {

    try {

        let tarefa = buscarTarefa(codigo);

        let novaPrioridade = prompt(
            "Digite a nova prioridade (1, 2 ou 3):"
        );

        if (novaPrioridade === null) return;

        validarDadosDaTarefa(tarefa.titulo, Number(novaPrioridade));

        tarefa.prioridade = Number(novaPrioridade);

        listarTarefas();

    } catch (erro) {
        alert(erro.message);
    }
}

// Evento de cadastro
document.getElementById("formTarefa").addEventListener("submit", function(event) {

    event.preventDefault();

    let titulo = document.getElementById("titulo").value;
    let prioridade = document.getElementById("prioridade").value;

    try {

        cadastrarTarefa(titulo, prioridade);

        document.getElementById("mensagem").textContent =
            "Tarefa cadastrada com sucesso!";

        document.getElementById("formTarefa").reset();

    } catch (erro) {

        document.getElementById("mensagem").textContent = erro.message;
    }
});
