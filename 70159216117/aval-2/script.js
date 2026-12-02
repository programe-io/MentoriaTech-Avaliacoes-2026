
// Array para armazenar as tarefas
let tarefas = [];

// Elementos do HTML
const formTarefa = document.getElementById("formTarefa");
const listaTarefas = document.getElementById("listaTarefas");

// Cadastrar uma nova tarefa
formTarefa.addEventListener("submit", function(event) {

    event.preventDefault();

    const codigo = Number(document.getElementById("codigo").value);
    const titulo = document.getElementById("titulo").value.trim();
    const prioridade = Number(document.getElementById("prioridade").value);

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
    const existe = tarefas.some(tarefa => tarefa.codigo === codigo);

    if (existe) {
        alert("Esse código já está cadastrado!");
        return;
    }

    // Criar objeto da tarefa
    const tarefa = {
        codigo: codigo,
        titulo: titulo,
        prioridade: prioridade,
        status: "Pendente"
    };

    // Adicionar ao array
    tarefas.push(tarefa);

    formTarefa.reset();

    listarTarefas();

});

// Listar tarefas cadastradas
function listarTarefas() {

    listaTarefas.innerHTML = "";

    tarefas.forEach(function(tarefa, index) {

        const linha = document.createElement("tr");

        const colunaCodigo = document.createElement("td");
        colunaCodigo.textContent = tarefa.codigo;

        const colunaTitulo = document.createElement("td");
        colunaTitulo.textContent = tarefa.titulo;

        const colunaPrioridade = document.createElement("td");
        colunaPrioridade.textContent =
            tarefa.prioridade === 1 ? "Alta" :
            tarefa.prioridade === 2 ? "Média" : "Baixa";

        const colunaStatus = document.createElement("td");
        colunaStatus.textContent = tarefa.status;

        if (tarefa.status === "Concluída") {
            colunaStatus.classList.add("concluida");
        }

        const colunaAcoes = document.createElement("td");

        // Botão para concluir tarefa
        const botaoConcluir = document.createElement("button");
        botaoConcluir.textContent = "Concluir";
        botaoConcluir.className = "btn-concluir";
        botaoConcluir.addEventListener("click", function() {
            concluirTarefa(index);
        });

        // Botão para alterar prioridade
        const botaoPrioridade = document.createElement("button");
        botaoPrioridade.textContent = "Prioridade";
        botaoPrioridade.className = "btn-prioridade";
        botaoPrioridade.addEventListener("click", function() {
            alterarPrioridade(index);
        });

        colunaAcoes.appendChild(botaoConcluir);
        colunaAcoes.appendChild(botaoPrioridade);

        linha.appendChild(colunaCodigo);
        linha.appendChild(colunaTitulo);
        linha.appendChild(colunaPrioridade);
        linha.appendChild(colunaStatus);
        linha.appendChild(colunaAcoes);

        listaTarefas.appendChild(linha);

    });

}

// Marcar tarefa como concluída
function concluirTarefa(index) {

    tarefas[index].status = "Concluída";

    listarTarefas();

}

// Alterar prioridade da tarefa
function alterarPrioridade(index) {

    const novaPrioridade = Number(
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
