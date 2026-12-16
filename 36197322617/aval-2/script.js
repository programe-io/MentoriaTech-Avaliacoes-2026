
// Vetor para armazenar as tarefas
let tarefas = [];

// Função para cadastrar uma tarefa
function cadastrarTarefa() {

    let codigo = Number(document.getElementById("codigo").value);

    let titulo = document.getElementById("titulo").value;

    let prioridade = document.getElementById("prioridade").value;

    // Validar campos vazios
    if (
        document.getElementById("codigo").value === "" ||
        titulo.trim() === "" ||
        prioridade === ""
    ) {
        alert("Preencha todos os campos!");
        return;
    }

    // Validar título
    if (titulo.trim().length < 5) {
        alert("O título deve ter no mínimo 5 caracteres!");
        return;
    }

    // Validar código
    if (codigo <= 0 || !Number.isInteger(codigo)) {
        alert("Informe um código válido!");
        return;
    }

    // Validar prioridade
    prioridade = Number(prioridade);

    if (prioridade < 1 || prioridade > 3) {
        alert("A prioridade deve ser entre 1 e 3!");
        return;
    }

    // Verificar código duplicado
    let existe = tarefas.find(t => t.codigo === codigo);

    if (existe) {
        alert("Já existe uma tarefa com esse código!");
        return;
    }

    // Criar objeto da tarefa
    let tarefa = {
        codigo: codigo,
        titulo: titulo,
        prioridade: prioridade,
        concluida: false
    };

    // Adicionar tarefa ao vetor
    tarefas.push(tarefa);

    alert("Tarefa cadastrada com sucesso!");

    limparCampos();

    listarTarefas();
}


// Função para listar as tarefas
function listarTarefas() {

    let tabela = document.getElementById("listaTarefas");

    tabela.innerHTML = "";

    tarefas.forEach(tarefa => {

        let linha = tabela.insertRow();

        linha.insertCell(0).textContent = tarefa.codigo;

        linha.insertCell(1).textContent = tarefa.titulo;

        let prioridadeTexto = "";

        if (tarefa.prioridade === 1) {
            prioridadeTexto = "1 - Alta";
        } else if (tarefa.prioridade === 2) {
            prioridadeTexto = "2 - Média";
        } else {
            prioridadeTexto = "3 - Baixa";
        }

        linha.insertCell(2).textContent = prioridadeTexto;

        let status = linha.insertCell(3);

        if (tarefa.concluida) {

            status.textContent = "Concluída";
            status.className = "concluida";

        } else {

            status.textContent = "Pendente";
            status.className = "pendente";

        }

    });

}


// Função para marcar tarefa como concluída
function concluirTarefa() {

    let codigo = document.getElementById("codigoAlterar").value;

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

        alert("Tarefa concluída com sucesso!");

        listarTarefas();

    } else {

        alert("Tarefa não encontrada!");

    }

}


// Função para alterar a prioridade
function alterarPrioridade() {

    let codigo = document.getElementById("codigoAlterar").value;

    let novaPrioridade = document.getElementById("novaPrioridade").value;

    if (codigo === "" || novaPrioridade === "") {
        alert("Informe o código e a nova prioridade!");
        return;
    }

    codigo = Number(codigo);
    novaPrioridade = Number(novaPrioridade);

    if (novaPrioridade < 1 || novaPrioridade > 3) {
        alert("A prioridade deve ser entre 1 e 3!");
        return;
    }

    let tarefa = tarefas.find(t => t.codigo === codigo);

    if (tarefa) {

        tarefa.prioridade = novaPrioridade;

        alert("Prioridade alterada com sucesso!");

        listarTarefas();

    } else {

        alert("Tarefa não encontrada!");

    }

}


// Função para limpar os campos
function limparCampos() {

    document.getElementById("codigo").value = "";

    document.getElementById("titulo").value = "";

    document.getElementById("prioridade").value = "";

}
