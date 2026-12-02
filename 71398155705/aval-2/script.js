let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];

// Validar tarefa
function validarTarefa(titulo, descricao) {
    if (titulo.length < 3) {
        throw new Error("O título deve ter pelo menos 3 caracteres.");
    }

    if (descricao.length < 5) {
        throw new Error("A descrição deve ter pelo menos 5 caracteres.");
    }
}

// Cadastrar tarefa
function cadastrarTarefa(titulo, descricao, prioridade) {
    validarTarefa(titulo, descricao);

    let novaTarefa = {
        codigo: Date.now(),
        titulo: titulo,
        descricao: descricao,
        prioridade: prioridade,
        concluida: false
    };

    tarefas.push(novaTarefa);

    salvarTarefas();
    listarTarefas();
}

// Salvar tarefas
function salvarTarefas() {
    localStorage.setItem("tarefas", JSON.stringify(tarefas));
}

// Listar tarefas
function listarTarefas() {
    const lista = document.getElementById("listaTarefas");

    lista.innerHTML = "";

    if (tarefas.length === 0) {
        lista.innerHTML = '<p class="vazio">Nenhuma tarefa cadastrada.</p>';
    }

    tarefas.forEach(function(tarefa) {
        const item = document.createElement("div");

        item.className = tarefa.concluida
            ? "tarefa concluida"
            : "tarefa";

        const titulo = document.createElement("h3");
        titulo.textContent = tarefa.titulo;

        const descricao = document.createElement("p");
        descricao.textContent = tarefa.descricao;

        const prioridade = document.createElement("p");
        prioridade.className = "prioridade";
        prioridade.textContent = "Prioridade: " + tarefa.prioridade;

        const status = document.createElement("p");
        status.textContent = tarefa.concluida
            ? "Status: Concluída"
            : "Status: Pendente";

        const acoes = document.createElement("div");
        acoes.className = "acoes";

        const botaoConcluir = document.createElement("button");
        botaoConcluir.className = "btn-concluir";
        botaoConcluir.textContent = tarefa.concluida
            ? "Reabrir tarefa"
            : "Concluir";

        botaoConcluir.onclick = function() {
            concluirTarefa(tarefa.codigo);
        };

        const botaoExcluir = document.createElement("button");
        botaoExcluir.className = "btn-excluir";
        botaoExcluir.textContent = "Excluir";

        botaoExcluir.onclick = function() {
            excluirTarefa(tarefa.codigo);
        };

        acoes.appendChild(botaoConcluir);
        acoes.appendChild(botaoExcluir);

        item.appendChild(titulo);
        item.appendChild(descricao);
        item.appendChild(prioridade);
        item.appendChild(status);
        item.appendChild(acoes);

        lista.appendChild(item);
    });

    atualizarContadores();
}

// Concluir tarefa
function concluirTarefa(codigo) {
    const tarefa = tarefas.find(
        (item) => item.codigo === codigo
    );

    if (tarefa) {
        tarefa.concluida = !tarefa.concluida;
    }

    salvarTarefas();
    listarTarefas();
}

// Excluir tarefa
function excluirTarefa(codigo) {
    tarefas = tarefas.filter(
        (item) => item.codigo !== codigo
    );

    salvarTarefas();
    listarTarefas();
}

// Atualizar contadores
function atualizarContadores() {
    document.getElementById("total").textContent = tarefas.length;

    document.getElementById("pendentes").textContent =
        tarefas.filter(tarefa => !tarefa.concluida).length;

    document.getElementById("concluidas").textContent =
        tarefas.filter(tarefa => tarefa.concluida).length;
}

// Evento do formulário
document.getElementById("formTarefa").addEventListener("submit", function(event) {
    event.preventDefault();

    const titulo = document.getElementById("titulo").value.trim();
    const descricao = document.getElementById("descricao").value.trim();
    const prioridade = document.getElementById("prioridade").value;

    try {
        cadastrarTarefa(titulo, descricao, prioridade);

        document.getElementById("formTarefa").reset();

    } catch (erro) {
        alert(erro.message);
    }
});

// Carregar tarefas ao abrir a página
listarTarefas();