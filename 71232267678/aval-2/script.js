
// Vetor para armazenar as tarefas
let tarefas = [];


// Função para cadastrar uma nova tarefa
function cadastrarTarefa() {

    let codigo = document.getElementById("codigo").value;
    let titulo = document.getElementById("titulo").value;
    let prioridade = document.getElementById("prioridade").value;

    // Verificar se os campos estão preenchidos
    if (codigo === "" || titulo.trim() === "" || prioridade === "") {

        alert("Preencha todos os campos!");
        return;
    }

    codigo = Number(codigo);
    prioridade = Number(prioridade);

    // Validar código
    if (!Number.isInteger(codigo) || codigo <= 0) {
        alert("O código deve ser um número inteiro positivo!");
        return;
    }

    // Validar título
    if (titulo.trim().length < 5) {
        alert("O título deve ter no mínimo 5 caracteres!");
        return;
    }

    // Validar prioridade
    if (prioridade < 1 || prioridade > 3) {
        alert("A prioridade deve ser entre 1 e 3!");
        return;
    }

    // Verificar código repetido
    let existe = tarefas.find(t => t.codigo === codigo);

    if (existe) {
        alert("Já existe uma tarefa com esse código!");
        return;
    }

    // Criar objeto tarefa
    let tarefa = {
        codigo: codigo,
        titulo: titulo.trim(),
        prioridade: prioridade,
        concluida: false
    };

    // Adicionar tarefa ao vetor
    tarefas.push(tarefa);

    alert("Tarefa cadastrada com sucesso!");

    // Limpar campos
    document.getElementById("codigo").value = "";
    document.getElementById("titulo").value = "";
    document.getElementById("prioridade").value = "";

    listarTarefas();
}


// Função para listar as tarefas
function listarTarefas() {

    let tabela = document.getElementById("listaTarefas");

    tabela.innerHTML = "";

    tarefas.forEach(function(tarefa) {

        let prioridadeTexto = "";

        if (tarefa.prioridade === 1) {
            prioridadeTexto = "Alta";
        } else if (tarefa.prioridade === 2) {
            prioridadeTexto = "Média";
        } else {
            prioridadeTexto = "Baixa";
        }

        let status = tarefa.concluida
            ? "Concluída"
            : "Pendente";

        let linha = document.createElement("tr");

        let codigo = document.createElement("td");
        codigo.textContent = tarefa.codigo;

        let titulo = document.createElement("td");
        titulo.textContent = tarefa.titulo;

        let prioridade = document.createElement("td");
        prioridade.textContent = prioridadeTexto;

        let statusCelula = document.createElement("td");
        statusCelula.textContent = status;

        statusCelula.className = tarefa.concluida
            ? "concluida"
            : "pendente";

        linha.appendChild(codigo);
        linha.appendChild(titulo);
        linha.appendChild(prioridade);
        linha.appendChild(statusCelula);

        tabela.appendChild(linha);

    });
}


// Função para marcar uma tarefa como concluída
function concluirTarefa() {

    let codigo = document.getElementById("codigoConcluir").value;

    if (codigo === "") {
        alert("Informe o código da tarefa!");
        return;
    }

    codigo = Number(codigo);

    let tarefa = tarefas.find(t => t.codigo === codigo);

    if (tarefa) {

        if (tarefa.concluida) {
            alert("Essa tarefa já está concluída!");
            return;
        }

        tarefa.concluida = true;

        alert("Tarefa marcada como concluída!");

        document.getElementById("codigoConcluir").value = "";

        listarTarefas();

    } else {

        alert("Tarefa não encontrada!");

    }
}


// Função para alterar a prioridade de uma tarefa
function alterarPrioridade() {

    let codigo = document.getElementById("codigoAlterar").value;

    let novaPrioridade =
        document.getElementById("novaPrioridade").value;

    if (codigo === "" || novaPrioridade === "") {

        alert("Informe o código e a nova prioridade!");
        return;
    }

    codigo = Number(codigo);
    novaPrioridade = Number(novaPrioridade);

    // Validar prioridade
    if (!Number.isInteger(novaPrioridade) ||
        novaPrioridade < 1 || novaPrioridade > 3) {

        alert("A prioridade deve ser entre 1 e 3!");
        return;
    }

    let tarefa = tarefas.find(t => t.codigo === codigo);

    if (tarefa) {

        tarefa.prioridade = novaPrioridade;

        alert("Prioridade alterada com sucesso!");

        document.getElementById("codigoAlterar").value = "";
        document.getElementById("novaPrioridade").value = "";

        listarTarefas();

    } else {

        alert("Tarefa não encontrada!");

    }
}
