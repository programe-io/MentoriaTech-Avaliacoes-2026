
const tarefas = [];

let proximoCodigo = 0;

// Validar os dados da tarefa
function validarDadosDaTarefa(titulo, prioridade) {

    if (titulo.trim().length < 5) {
        throw new Error("O título deve ter no mínimo 5 caracteres.");
    }

    prioridade = Number(prioridade);

    if (prioridade < 1 || prioridade > 3 ||
        !Number.isInteger(prioridade)) {
        throw new Error("A prioridade deve ser entre 1 e 3.");
    }
}

// Cadastrar tarefa
function cadastrarTarefa(titulo, prioridade) {

    validarDadosDaTarefa(titulo, prioridade);

    proximoCodigo++;

    const tarefa = {
        codigo: proximoCodigo,
        titulo: titulo.trim(),
        prioridade: Number(prioridade),
        status: true
    };

    tarefas.push(tarefa);

    return tarefa;
}

// Listar tarefas
function listarTarefas() {
    return tarefas;
}

// Buscar tarefa pelo código
function buscarTarefa(codigo) {

    const tarefa = tarefas.find(
        item => item.codigo === Number(codigo)
    );

    if (!tarefa) {
        throw new Error("Tarefa não encontrada.");
    }

    return tarefa;
}

// Concluir tarefa
function concluirTarefa(codigo) {

    const tarefa = buscarTarefa(codigo);

    if (tarefa.status === false) {
        throw new Error("Essa tarefa já foi concluída.");
    }

    tarefa.status = false;

    return tarefa;
}

// Alterar prioridade
function alterarPrioridade(codigo, novaPrioridade) {

    const tarefa = buscarTarefa(codigo);

    validarDadosDaTarefa(
        tarefa.titulo,
        novaPrioridade
    );

    tarefa.prioridade = Number(novaPrioridade);

    return tarefa;
}

// Mostrar mensagem
function mostrarMensagem(texto, erro = false) {

    const mensagem = document.getElementById("mensagem");

    mensagem.textContent = texto;
    mensagem.style.color = erro ? "red" : "green";
}

// Atualizar números do resumo
function atualizarResumo() {

    document.getElementById("total").textContent =
        tarefas.length;

    document.getElementById("andamento").textContent =
        tarefas.filter(t => t.status).length;

    document.getElementById("concluidas").textContent =
        tarefas.filter(t => !t.status).length;
}

// Mostrar tarefas na tela
function renderizarTarefas(lista = listarTarefas()) {

    const area = document.getElementById("listaTarefas");

    area.innerHTML = "";

    if (lista.length === 0) {
        area.textContent = "Nenhuma tarefa cadastrada.";
    }

    lista.forEach(tarefa => {

        const div = document.createElement("div");
        div.className = "tarefa";

        const titulo = document.createElement("p");

        titulo.textContent =
            `#${tarefa.codigo} - ${tarefa.titulo}`;

        if (!tarefa.status) {
            titulo.classList.add("concluida");
        }

        const prioridade = document.createElement("p");

        const nomes = {
            1: "Alta",
            2: "Média",
            3: "Baixa"
        };

        prioridade.textContent =
            "Prioridade: " + nomes[tarefa.prioridade];

        const status = document.createElement("p");

        status.textContent = tarefa.status
            ? "Em andamento"
            : "Concluída";

        const acoes = document.createElement("div");
        acoes.className = "acoes";

        if (tarefa.status) {

            const concluir = document.createElement("button");

            concluir.textContent = "Concluir";

            concluir.onclick = function() {

                try {
                    concluirTarefa(tarefa.codigo);

                    mostrarMensagem("Tarefa concluída!");

                    renderizarTarefas();

                } catch (erro) {
                    mostrarMensagem(erro.message, true);
                }
            };

            acoes.appendChild(concluir);
        }

        const alterar = document.createElement("button");

        alterar.textContent = "Alterar prioridade";

        alterar.onclick = function() {

            const novaPrioridade = prompt(
                "Digite a prioridade (1, 2 ou 3):"
            );

            if (novaPrioridade === null) return;

            try {
                alterarPrioridade(
                    tarefa.codigo,
                    novaPrioridade
                );

                mostrarMensagem("Prioridade alterada!");

                renderizarTarefas();

            } catch (erro) {
                mostrarMensagem(erro.message, true);
            }
        };

        acoes.appendChild(alterar);

        div.append(
            titulo,
            prioridade,
            status,
            acoes
        );

        area.appendChild(div);
    });

    atualizarResumo();
}

// Evento de cadastro
document.getElementById("taskForm")
    .addEventListener("submit", function(evento) {

        evento.preventDefault();

        const titulo = document.getElementById("titulo").value;

        const prioridade =
            document.getElementById("prioridade").value;

        try {

            cadastrarTarefa(titulo, prioridade);

            mostrarMensagem("Tarefa cadastrada com sucesso!");

            this.reset();

            document.getElementById("prioridade").value = "2";

            renderizarTarefas();

        } catch (erro) {

            mostrarMensagem(erro.message, true);
        }
    });

// Evento de busca
document.getElementById("buscarBtn")
    .addEventListener("click", function() {

        const codigo =
            document.getElementById("busca").value;

        if (!codigo) {
            mostrarMensagem("Digite um código.", true);
            return;
        }

        try {

            const tarefa = buscarTarefa(codigo);

            renderizarTarefas([tarefa]);

            mostrarMensagem("Tarefa encontrada!");

        } catch (erro) {

            renderizarTarefas();

            mostrarMensagem(erro.message, true);
        }
    });

// Limpar busca
document.getElementById("limparBusca")
    .addEventListener("click", function() {

        document.getElementById("busca").value = "";

        mostrarMensagem("");

        renderizarTarefas();
    });

// Iniciar sistema
renderizarTarefas();
