
let tarefas = [];
let proximoCodigo = 1;

// Validar dados
function validarDadosDaTarefa(titulo, prioridade) {

    if (titulo.trim().length < 5) {
        throw new Error("O título deve ter no mínimo 5 caracteres.");
    }

    if (!Number.isInteger(prioridade) ||
        prioridade < 1 || prioridade > 3) {
        throw new Error("A prioridade deve estar entre 1 e 3.");
    }
}

// Cadastrar tarefa
function cadastrarTarefa(titulo, prioridade) {

    validarDadosDaTarefa(titulo, prioridade);

    let novaTarefa = {
        codigo: proximoCodigo++,
        titulo: titulo.trim(),
        prioridade: prioridade,
        status: true
    };

    tarefas.push(novaTarefa);

    listarTarefas();
}

// Listar tarefas
function listarTarefas(filtro = "todas") {

    const lista = document.getElementById("listaTarefas");
    lista.innerHTML = "";

    let tarefasFiltradas = tarefas;

    if (filtro === "pendentes") {
        tarefasFiltradas = tarefas.filter(t => t.status);
    }

    if (filtro === "concluidas") {
        tarefasFiltradas = tarefas.filter(t => !t.status);
    }

    if (tarefasFiltradas.length === 0) {
        lista.textContent = "Nenhuma tarefa encontrada.";
        return;
    }

    tarefasFiltradas.forEach(tarefa => {

        let prioridadeTexto =
            tarefa.prioridade === 1 ? "Alta" :
            tarefa.prioridade === 2 ? "Média" : "Baixa";

        let classe =
            tarefa.prioridade === 1 ? "alta" :
            tarefa.prioridade === 2 ? "media" : "baixa";

        const item = document.createElement("div");
        item.className = tarefa.status
            ? "tarefa"
            : "tarefa concluida";

        const titulo = document.createElement("h3");
        titulo.textContent = tarefa.titulo;

        const codigo = document.createElement("p");
        codigo.textContent = "Código: " + tarefa.codigo;

        const prioridade = document.createElement("p");
        prioridade.className = classe;
        prioridade.textContent = "Prioridade: " + prioridadeTexto;

        const status = document.createElement("p");
        status.textContent = tarefa.status
            ? "Status: Pendente"
            : "Status: Concluída";

        item.append(titulo, codigo, prioridade, status);

        if (tarefa.status) {
            const concluir = document.createElement("button");
            concluir.textContent = "Concluir tarefa";
            concluir.className = "btn-concluir";
            concluir.onclick = () => concluirTarefa(tarefa.codigo);
            item.appendChild(concluir);
        }

        const excluir = document.createElement("button");
        excluir.textContent = "Excluir";
        excluir.className = "btn-excluir";
        excluir.onclick = () => excluirTarefa(tarefa.codigo);
        item.appendChild(excluir);

        lista.appendChild(item);
    });
}

// Buscar tarefa
function buscarTarefa(codigo) {

    const tarefa = tarefas.find(t => t.codigo === codigo);

    if (!tarefa) {
        throw new Error("Tarefa não encontrada.");
    }

    return tarefa;
}

// Concluir tarefa
function concluirTarefa(codigo) {

    try {
        const tarefa = buscarTarefa(codigo);

        if (!tarefa.status) {
            throw new Error("Esta tarefa já foi concluída.");
        }

        tarefa.status = false;

        listarTarefas();
        alert("Tarefa concluída com sucesso!");

    } catch (erro) {
        alert(erro.message);
    }
}

// Alterar prioridade
function alterarPrioridade() {

    try {
        const codigo = Number(
            document.getElementById("codigoTarefa").value
        );

        const prioridade = Number(
            document.getElementById("novaPrioridade").value
        );

        if (!Number.isInteger(codigo) || codigo < 1) {
            throw new Error("Informe um código válido.");
        }

        const tarefa = buscarTarefa(codigo);

        validarDadosDaTarefa(tarefa.titulo, prioridade);

        tarefa.prioridade = prioridade;

        listarTarefas();

        alert("Prioridade alterada com sucesso!");

        document.getElementById("codigoTarefa").value = "";
        document.getElementById("novaPrioridade").value = "";

    } catch (erro) {
        alert(erro.message);
    }
}

// Excluir tarefa
function excluirTarefa(codigo) {

    if (!confirm("Deseja excluir esta tarefa?")) {
        return;
    }

    tarefas = tarefas.filter(t => t.codigo !== codigo);

    listarTarefas();

    alert("Tarefa excluída com sucesso!");
}

// Formulário de cadastro
document.getElementById("formTarefa")
.addEventListener("submit", function(event) {

    event.preventDefault();

    try {
        const titulo =
            document.getElementById("titulo").value;

        const prioridade = Number(
            document.getElementById("prioridade").value
        );

        cadastrarTarefa(titulo, prioridade);

        document.getElementById("formTarefa").reset();

        alert("Tarefa cadastrada com sucesso!");

    } catch (erro) {
        alert(erro.message);
    }
});

// Inicialização
listarTarefas();
