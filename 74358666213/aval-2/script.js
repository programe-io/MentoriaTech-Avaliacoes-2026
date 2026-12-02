
let tarefas = [];

// Cadastrar uma nova tarefa
document.getElementById("formTarefa").addEventListener("submit", function(event) {

    event.preventDefault();

    let codigo = Number(document.getElementById("codigo").value);

    let titulo = document.getElementById("titulo").value.trim();

    let prioridade = Number(document.getElementById("prioridade").value);

    // Validar título
    if (titulo.length < 5) {
        alert("O título deve ter no mínimo 5 caracteres!");
        return;
    }

    // Validar prioridade
    if (![1, 2, 3].includes(prioridade)) {
        alert("Prioridade inválida!");
        return;
    }

    // Verificar código duplicado
    if (tarefas.some(t => t.codigo === codigo)) {
        alert("Código já cadastrado!");
        return;
    }

    // Criar tarefa
    let tarefa = {
        codigo: codigo,
        titulo: titulo,
        prioridade: prioridade,
        status: "Pendente"
    };

    tarefas.push(tarefa);

    alert("Tarefa cadastrada com sucesso!");

    document.getElementById("formTarefa").reset();

    listarTarefas();

});


// Listar tarefas cadastradas
function listarTarefas() {

    let tabela = document.getElementById("listaTarefas");

    tabela.innerHTML = "";

    tarefas.forEach(function(tarefa) {

        let linha = document.createElement("tr");

        let codigo = document.createElement("td");
        codigo.textContent = tarefa.codigo;

        let titulo = document.createElement("td");
        titulo.textContent = tarefa.titulo;

        let prioridade = document.createElement("td");

        if (tarefa.prioridade === 1) {
            prioridade.textContent = "Alta";
        } else if (tarefa.prioridade === 2) {
            prioridade.textContent = "Média";
        } else {
            prioridade.textContent = "Baixa";
        }

        let status = document.createElement("td");
        status.textContent = tarefa.status;

        if (tarefa.status === "Concluída") {
            status.className = "concluida";
        }

        let acoes = document.createElement("td");

        // Botão para concluir tarefa
        let botaoConcluir = document.createElement("button");

        botaoConcluir.textContent = tarefa.status === "Concluída"
            ? "Concluída"
            : "Concluir";

        botaoConcluir.className = "finalizar";

        botaoConcluir.disabled = tarefa.status === "Concluída";

        botaoConcluir.onclick = function() {
            concluirTarefa(tarefa.codigo);
        };

        // Botão para alterar prioridade
        let botaoAlterar = document.createElement("button");

        botaoAlterar.textContent = "Alterar Prioridade";

        botaoAlterar.className = "alterar";

        botaoAlterar.onclick = function() {
            alterarPrioridade(tarefa.codigo);
        };

        acoes.appendChild(botaoConcluir);
        acoes.appendChild(botaoAlterar);

        linha.appendChild(codigo);
        linha.appendChild(titulo);
        linha.appendChild(prioridade);
        linha.appendChild(status);
        linha.appendChild(acoes);

        tabela.appendChild(linha);

    });

}


// Marcar tarefa como concluída
function concluirTarefa(codigo) {

    let tarefa = tarefas.find(t => t.codigo === codigo);

    if (tarefa) {

        tarefa.status = "Concluída";

        alert("Tarefa concluída com sucesso!");

        listarTarefas();

    }

}


// Alterar prioridade da tarefa
function alterarPrioridade(codigo) {

    let tarefa = tarefas.find(t => t.codigo === codigo);

    if (tarefa) {

        let novaPrioridade = prompt(
            "Digite a nova prioridade:\n1 - Alta\n2 - Média\n3 - Baixa"
        );

        if (novaPrioridade === null || novaPrioridade.trim() === "") {
            return;
        }

        novaPrioridade = Number(novaPrioridade);

        if (![1, 2, 3].includes(novaPrioridade)) {

            alert("Prioridade inválida! Escolha entre 1, 2 ou 3.");

            return;

        }

        tarefa.prioridade = novaPrioridade;

        alert("Prioridade alterada com sucesso!");

        listarTarefas();

    }

}
