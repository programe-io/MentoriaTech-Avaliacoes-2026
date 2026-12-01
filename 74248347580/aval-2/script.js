
// Carregar tarefas salvas
let tarefas = JSON.parse(
    localStorage.getItem("tarefas")
) || [];

// Salvar tarefas no navegador
function salvar() {

    localStorage.setItem(
        "tarefas",
        JSON.stringify(tarefas)
    );

}

// Cadastrar nova tarefa
function cadastrarTarefa() {

    let codigo = document.getElementById("codigo").value.trim();

    let titulo = document.getElementById("titulo").value.trim();

    let prioridade = Number(
        document.getElementById("prioridade").value
    );

    // Validar campos
    if (!codigo || !titulo || !document.getElementById("prioridade").value) {

        alert("Preencha todos os campos!");

        return;
    }

    // Validar tamanho do título
    if (titulo.length < 5) {

        alert("O título deve ter no mínimo 5 caracteres!");

        return;
    }

    // Validar prioridade
    if (![1, 2, 3].includes(prioridade)) {

        alert("A prioridade deve ser entre 1 e 3!");

        return;
    }

    // Verificar código duplicado
    if (tarefas.some(t => t.codigo === codigo)) {

        alert("Esse código já está cadastrado!");

        return;
    }

    // Criar objeto da tarefa
    let tarefa = {

        codigo: codigo,

        titulo: titulo,

        prioridade: prioridade,

        concluida: false

    };

    tarefas.push(tarefa);

    salvar();

    listarTarefas();

    // Limpar campos
    document.getElementById("codigo").value = "";

    document.getElementById("titulo").value = "";

    document.getElementById("prioridade").value = "";

    alert("Tarefa cadastrada com sucesso!");

}

// Listar tarefas cadastradas
function listarTarefas() {

    let lista = document.getElementById("listaTarefas");

    lista.innerHTML = "";

    tarefas.forEach((tarefa, indice) => {

        let status = tarefa.concluida
            ? "Concluída"
            : "Pendente";

        let classe = tarefa.concluida
            ? "concluida"
            : "pendente";

        let nomePrioridade = "";

        if (tarefa.prioridade === 1) {
            nomePrioridade = "1 - Alta";
        } else if (tarefa.prioridade === 2) {
            nomePrioridade = "2 - Média";
        } else {
            nomePrioridade = "3 - Baixa";
        }

        lista.innerHTML += `

            <tr>

                <td>${tarefa.codigo}</td>

                <td>${tarefa.titulo}</td>

                <td>${nomePrioridade}</td>

                <td class="${classe}">${status}</td>

                <td>

                    <button
                        class="concluir"
                        onclick="concluirTarefa(${indice})">

                        Concluir

                    </button>

                    <button
                        class="alterar"
                        onclick="alterarPrioridade(${indice})">

                        Prioridade

                    </button>

                </td>

            </tr>

        `;

    });

    atualizarResumo();

}

// Marcar tarefa como concluída
function concluirTarefa(indice) {

    if (tarefas[indice].concluida) {

        alert("Essa tarefa já foi concluída!");

        return;
    }

    tarefas[indice].concluida = true;

    salvar();

    listarTarefas();

    alert("Tarefa marcada como concluída!");

}

// Alterar prioridade da tarefa
function alterarPrioridade(indice) {

    let novaPrioridade = prompt(
        "Digite a nova prioridade:\n1 - Alta\n2 - Média\n3 - Baixa"
    );

    if (novaPrioridade === null || novaPrioridade.trim() === "") {

        return;
    }

    novaPrioridade = Number(novaPrioridade);

    if (![1, 2, 3].includes(novaPrioridade)) {

        alert("Prioridade inválida! Digite 1, 2 ou 3.");

        return;
    }

    tarefas[indice].prioridade = novaPrioridade;

    salvar();

    listarTarefas();

    alert("Prioridade alterada com sucesso!");

}

// Atualizar resumo
function atualizarResumo() {

    let total = tarefas.length;

    let concluidas = tarefas.filter(
        tarefa => tarefa.concluida
    ).length;

    let pendentes = total - concluidas;

    document.getElementById("totalTarefas").textContent =
        total;

    document.getElementById("tarefasConcluidas").textContent =
        concluidas;

    document.getElementById("tarefasPendentes").textContent =
        pendentes;

}

// Mostrar tarefas ao abrir a página
listarTarefas();
