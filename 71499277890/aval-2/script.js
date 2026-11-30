
let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];

const form = document.getElementById("formTarefa");

// CADASTRAR TAREFA
form.addEventListener("submit", function(event) {

    event.preventDefault();

    const codigo = document.getElementById("codigo").value.trim();
    const titulo = document.getElementById("titulo").value.trim();
    const prioridade = Number(document.getElementById("prioridade").value);

    // VALIDAR TÍTULO
    if (titulo.length < 5) {
        alert("O título precisa ter no mínimo 5 caracteres!");
        return;
    }

    // VALIDAR PRIORIDADE
    if (![1, 2, 3].includes(prioridade)) {
        alert("Escolha uma prioridade entre 1 e 3!");
        return;
    }

    // VALIDAR CÓDIGO
    if (!codigo) {
        alert("Digite o código da tarefa!");
        return;
    }

    // VERIFICAR CÓDIGO REPETIDO
    const existe = tarefas.some(tarefa => tarefa.codigo === codigo);

    if (existe) {
        alert("Este código já está cadastrado!");
        return;
    }

    const novaTarefa = {
        codigo: codigo,
        titulo: titulo,
        prioridade: prioridade,
        status: "Pendente"
    };

    tarefas.push(novaTarefa);

    salvarDados();
    atualizarTela();

    form.reset();

    alert("Tarefa cadastrada com sucesso!");
});


// LISTAR TAREFAS
function listarTarefas() {

    const lista = document.getElementById("listaTarefas");

    lista.innerHTML = "";

    if (tarefas.length === 0) {

        lista.innerHTML = `
            <tr>
                <td colspan="5" class="vazio">
                    Nenhuma tarefa cadastrada.
                </td>
            </tr>
        `;

        return;
    }

    tarefas.forEach((tarefa, indice) => {

        const linha = document.createElement("tr");

        // Código
        const codigo = document.createElement("td");
        codigo.textContent = tarefa.codigo;
        linha.appendChild(codigo);

        // Título
        const titulo = document.createElement("td");
        titulo.textContent = tarefa.titulo;
        linha.appendChild(titulo);

        // Prioridade
        const prioridade = document.createElement("td");

        const nomesPrioridade = {
            1: "1 - Alta",
            2: "2 - Média",
            3: "3 - Baixa"
        };

        prioridade.textContent = nomesPrioridade[tarefa.prioridade];

        prioridade.className = {
            1: "prioridade-alta",
            2: "prioridade-media",
            3: "prioridade-baixa"
        }[tarefa.prioridade];

        linha.appendChild(prioridade);

        // Status
        const status = document.createElement("td");

        status.textContent = tarefa.status;

        status.className = tarefa.status === "Concluída"
            ? "status-concluida"
            : "status-pendente";

        linha.appendChild(status);

        // Ações
        const acoes = document.createElement("td");

        // Botão concluir
        const btnConcluir = document.createElement("button");

        btnConcluir.textContent =
            tarefa.status === "Concluída" ? "Concluída" : "Concluir";

        btnConcluir.className = "concluir";

        btnConcluir.disabled = tarefa.status === "Concluída";

        btnConcluir.addEventListener("click", function() {
            concluirTarefa(indice);
        });

        // Botão alterar prioridade
        const btnAlterar = document.createElement("button");

        btnAlterar.textContent = "Prioridade";
        btnAlterar.className = "alterar";

        btnAlterar.addEventListener("click", function() {
            alterarPrioridade(indice);
        });

        // Botão excluir
        const btnExcluir = document.createElement("button");

        btnExcluir.textContent = "Excluir";
        btnExcluir.className = "excluir";

        btnExcluir.addEventListener("click", function() {
            excluirTarefa(indice);
        });

        acoes.appendChild(btnConcluir);
        acoes.appendChild(btnAlterar);
        acoes.appendChild(btnExcluir);

        linha.appendChild(acoes);

        lista.appendChild(linha);
    });
}


// MARCAR COMO CONCLUÍDA
function concluirTarefa(indice) {

    tarefas[indice].status = "Concluída";

    salvarDados();
    atualizarTela();

    alert("Tarefa concluída com sucesso!");
}


// ALTERAR PRIORIDADE
function alterarPrioridade(indice) {

    const novaPrioridade = prompt(
        "Digite a nova prioridade:\n\n1 - Alta\n2 - Média\n3 - Baixa"
    );

    if (novaPrioridade === null) {
        return;
    }

    const prioridade = Number(novaPrioridade);

    if (![1, 2, 3].includes(prioridade)) {
        alert("Prioridade inválida! Digite 1, 2 ou 3.");
        return;
    }

    tarefas[indice].prioridade = prioridade;

    salvarDados();
    atualizarTela();

    alert("Prioridade alterada com sucesso!");
}


// EXCLUIR TAREFA
function excluirTarefa(indice) {

    const confirmar = confirm(
        "Deseja realmente excluir esta tarefa?"
    );

    if (confirmar) {

        tarefas.splice(indice, 1);

        salvarDados();
        atualizarTela();

        alert("Tarefa excluída!");
    }
}


// ATUALIZAR RESUMO
function atualizarResumo() {

    const total = tarefas.length;

    const concluidas = tarefas.filter(
        tarefa => tarefa.status === "Concluída"
    ).length;

    const pendentes = total - concluidas;

    document.getElementById("totalTarefas").textContent = total;

    document.getElementById("tarefasPendentes").textContent = pendentes;

    document.getElementById("tarefasConcluidas").textContent = concluidas;
}


// SALVAR NO NAVEGADOR
function salvarDados() {

    localStorage.setItem("tarefas", JSON.stringify(tarefas));

}


// ATUALIZAR A TELA
function atualizarTela() {

    listarTarefas();

    atualizarResumo();

}


// INICIAR SISTEMA
atualizarTela();
