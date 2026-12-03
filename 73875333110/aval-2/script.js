
let tarefas = [];
let proximoCodigo = 1;

function validarTarefa(titulo, prioridade) {
    if (titulo.trim().length < 3) {
        throw new Error("O título deve ter pelo menos três caracteres");
    }

    if (!["Baixa", "Média", "Alta"].includes(prioridade)) {
        throw new Error("Prioridade inválida");
    }
}

// CREATE
function cadastrarTarefa(titulo, prioridade) {
    validarTarefa(titulo, prioridade);

    let novaTarefa = {
        codigo: proximoCodigo++,
        titulo: titulo,
        prioridade: prioridade,
        concluida: false
    };

    tarefas.push(novaTarefa);
    listarTarefas();
}

// READ
function listarTarefas() {
    const lista = document.getElementById("listaTarefas");

    lista.innerHTML = "";

    tarefas.forEach(tarefa => {
        const div = document.createElement("div");

        div.className = tarefa.concluida
            ? "tarefa concluida"
            : "tarefa";

        const titulo = document.createElement("h3");
        titulo.textContent = tarefa.titulo;

        const prioridade = document.createElement("p");
        prioridade.textContent = "Prioridade: " + tarefa.prioridade;

        const status = document.createElement("p");
        status.textContent = tarefa.concluida
            ? "Status: Concluída"
            : "Status: Pendente";

        const acoes = document.createElement("div");
        acoes.className = "acoes";

        const concluir = document.createElement("button");
        concluir.textContent = tarefa.concluida
            ? "Reabrir"
            : "Concluir";

        concluir.onclick = () => concluirTarefa(tarefa.codigo);

        const editar = document.createElement("button");
        editar.textContent = "Editar";

        editar.onclick = () => {
            const novoTitulo = prompt("Novo título:", tarefa.titulo);

            if (novoTitulo === null) return;

            const novaPrioridade = prompt(
                "Nova prioridade (Baixa, Média ou Alta):",
                tarefa.prioridade
            );

            if (novaPrioridade === null) return;

            try {
                atualizarTarefa(
                    tarefa.codigo,
                    novoTitulo,
                    novaPrioridade
                );
            } catch (erro) {
                alert(erro.message);
            }
        };

        const excluir = document.createElement("button");
        excluir.textContent = "Excluir";
        excluir.className = "excluir";

        excluir.onclick = () => excluirTarefa(tarefa.codigo);

        acoes.append(concluir, editar, excluir);

        div.append(titulo, prioridade, status, acoes);

        lista.appendChild(div);
    });
}

// UPDATE
function atualizarTarefa(codigo, novoTitulo, novaPrioridade) {
    validarTarefa(novoTitulo, novaPrioridade);

    const tarefa = tarefas.find(
        tarefa => tarefa.codigo === codigo
    );

    if (!tarefa) {
        throw new Error("Tarefa não encontrada");
    }

    tarefa.titulo = novoTitulo.trim();
    tarefa.prioridade = novaPrioridade;

    listarTarefas();
}

// Concluir ou reabrir tarefa
function concluirTarefa(codigo) {
    const tarefa = tarefas.find(
        tarefa => tarefa.codigo === codigo
    );

    if (!tarefa) {
        throw new Error("Tarefa não encontrada");
    }

    tarefa.concluida = !tarefa.concluida;

    listarTarefas();
}

// DELETE
function excluirTarefa(codigo) {
    const indice = tarefas.findIndex(
        tarefa => tarefa.codigo === codigo
    );

    if (indice === -1) {
        throw new Error("Tarefa não encontrada");
    }

    tarefas.splice(indice, 1);

    listarTarefas();
}

// Cadastro pelo formulário
document.getElementById("formTarefa").addEventListener(
    "submit",
    function(event) {
        event.preventDefault();

        const titulo = document.getElementById("titulo").value;
        const prioridade = document.getElementById("prioridade").value;

        try {
            cadastrarTarefa(titulo, prioridade);

            this.reset();
        } catch (erro) {
            alert(erro.message);
        }
    }
);

listarTarefas();
