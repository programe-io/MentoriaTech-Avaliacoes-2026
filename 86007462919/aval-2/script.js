
let tarefas = [];
let proximoCodigo = 0;

// Validar os dados da tarefa
function validarDadosDaTarefa(titulo, prioridade) {
    if (typeof titulo !== "string" || titulo.length < 5) {
        throw new Error("O título deve ter no mínimo cinco caracteres");
    }

    if (prioridade < 1 || prioridade > 3) {
        throw new Error("A prioridade deve estar entre 1 e 3");
    }
}

// Cadastrar uma tarefa
function cadastrarTarefa(titulo, prioridade) {
    validarDadosDaTarefa(titulo, prioridade);

    proximoCodigo++;

    let novaTarefa = {
        codigo: proximoCodigo,
        titulo: titulo,
        prioridade: prioridade,
        status: true
    };

    tarefas.push(novaTarefa);

    return novaTarefa;
}

// Listar tarefas
function listarTarefas() {
    return tarefas;
}

// Buscar tarefa pelo código
function buscarTarefa(codigo) {
    const tarefa = tarefas.find(
        (item) => item.codigo === codigo
    );

    if (!tarefa) {
        throw new Error("Código da tarefa não encontrado");
    }

    return tarefa;
}

// Concluir uma tarefa
function concluirTarefa(codigo) {
    const tarefa = buscarTarefa(codigo);

    if (tarefa.status === false) {
        throw new Error("Essa tarefa já está concluída");
    }

    tarefa.status = false;
}

// Alterar prioridade
function alterarPrioridade(codigo, novaPrioridade) {
    const tarefa = buscarTarefa(codigo);

    validarDadosDaTarefa(
        tarefa.titulo,
        novaPrioridade
    );

    tarefa.prioridade = novaPrioridade;
}

// Mostrar mensagens
function mostrarMensagem(texto, erro = false) {
    const mensagem = document.getElementById("mensagem");

    mensagem.textContent = texto;
    mensagem.style.color = erro ? "red" : "green";
}

// Exibir tarefas na tela
function exibirTarefas() {
    const lista = document.getElementById("listaTarefas");
    lista.innerHTML = "";

    listarTarefas().forEach((tarefa) => {
        const div = document.createElement("div");

        div.className = tarefa.status
            ? "tarefa"
            : "tarefa concluida";

        const titulo = document.createElement("h3");
        titulo.textContent = tarefa.titulo;

        const codigo = document.createElement("p");
        codigo.textContent = "Código: " + tarefa.codigo;

        const prioridade = document.createElement("p");
        prioridade.textContent = "Prioridade: " + tarefa.prioridade;

        const status = document.createElement("p");
        status.textContent = tarefa.status
            ? "Em andamento"
            : "Concluída";

        div.append(titulo, codigo, prioridade, status);

        if (tarefa.status) {
            const botao = document.createElement("button");
            botao.textContent = "Concluir";

            botao.addEventListener("click", () => {
                try {
                    concluirTarefa(tarefa.codigo);
                    mostrarMensagem("Tarefa concluída!");
                    exibirTarefas();
                } catch (erro) {
                    mostrarMensagem(erro.message, true);
                }
            });

            div.appendChild(botao);
        }

        lista.appendChild(div);
    });
}

// Formulário de cadastro
document.getElementById("formTarefa")
.addEventListener("submit", function(event) {
    event.preventDefault();

    const titulo = document.getElementById("titulo").value.trim();
    const prioridade = Number(
        document.getElementById("prioridade").value
    );

    try {
        cadastrarTarefa(titulo, prioridade);

        mostrarMensagem("Tarefa cadastrada com sucesso!");

        this.reset();
        exibirTarefas();

    } catch (erro) {
        mostrarMensagem(erro.message, true);
    }
});

// Formulário de alteração de prioridade
document.getElementById("formPrioridade")
.addEventListener("submit", function(event) {
    event.preventDefault();

    const codigo = Number(
        document.getElementById("codigo").value
    );

    const novaPrioridade = Number(
        document.getElementById("novaPrioridade").value
    );

    try {
        alterarPrioridade(codigo, novaPrioridade);

        mostrarMensagem("Prioridade alterada com sucesso!");

        this.reset();
        exibirTarefas();

    } catch (erro) {
        mostrarMensagem(erro.message, true);
    }
});
