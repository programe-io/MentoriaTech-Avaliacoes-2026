
let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];

const form = document.getElementById("formTarefa");
const tituloInput = document.getElementById("titulo");
const prioridadeInput = document.getElementById("prioridade");
const listaTarefas = document.getElementById("listaTarefas");
const mensagem = document.getElementById("mensagem");

// Cadastrar tarefa
function cadastrarTarefa(event) {
    event.preventDefault();

    const titulo = tituloInput.value.trim();
    const prioridade = Number(prioridadeInput.value);

    if (!validarTarefa(titulo, prioridade)) {
        return;
    }

    const novaTarefa = {
        codigo: Date.now(),
        titulo: titulo,
        prioridade: prioridade,
        concluida: false
    };

    tarefas.push(novaTarefa);

    salvarTarefas();
    listarTarefas();

    form.reset();

    mostrarMensagem("Tarefa cadastrada com sucesso!", "sucesso");
}

// Validar dados
function validarTarefa(titulo, prioridade) {
    if (titulo === "") {
        mostrarMensagem("Digite o título da tarefa.", "erro");
        return false;
    }

    if (titulo.length < 5) {
        mostrarMensagem("O título deve possuir pelo menos 5 caracteres.", "erro");
        return false;
    }

    if (![1, 2, 3].includes(prioridade)) {
        mostrarMensagem("Selecione uma prioridade válida.", "erro");
        return false;
    }

    return true;
}

// Listar tarefas
function listarTarefas() {
    listaTarefas.innerHTML = "";

    atualizarIndicadores();

    if (tarefas.length === 0) {
        listaTarefas.innerHTML = `
            <p class="vazio">Nenhuma tarefa cadastrada.</p>
        `;
        return;
    }

    tarefas.forEach(function(tarefa) {
        const card = document.createElement("div");
        card.classList.add("card-tarefa");

        if (tarefa.concluida) {
            card.classList.add("card-concluida");
        }

        let nomePrioridade = "";
        let classePrioridade = "";

        if (tarefa.prioridade === 1) {
            nomePrioridade = "Alta";
            classePrioridade = "alta";
        } else if (tarefa.prioridade === 2) {
            nomePrioridade = "Média";
            classePrioridade = "media";
        } else {
            nomePrioridade = "Baixa";
            classePrioridade = "baixa";
        }

        const status = tarefa.concluida ? "Concluída" : "Pendente";
        const classeStatus = tarefa.concluida ? "status-concluida" : "";

        card.innerHTML = `
            <h3>${tarefa.titulo}</h3>

            <div class="info-tarefa">
                <span class="codigo">Código: ${tarefa.codigo}</span>

                <span class="prioridade ${classePrioridade}">
                    Prioridade ${tarefa.prioridade} - ${nomePrioridade}
                </span>

                <span class="status ${classeStatus}">
                    ${status}
                </span>
            </div>

            <div class="acoes">
                <button 
                    class="btn-concluir"
                    onclick="marcarConcluida(${tarefa.codigo})"
                    ${tarefa.concluida ? "disabled" : ""}
                >
                    ${tarefa.concluida ? "Tarefa concluída" : "Concluir tarefa"}
                </button>

                <button 
                    class="btn-prioridade"
                    onclick="alterarPrioridade(${tarefa.codigo})"
                    ${tarefa.concluida ? "disabled" : ""}
                >
                    Alterar prioridade
                </button>
            </div>
        `;

        listaTarefas.appendChild(card);
    });
}

// Marcar tarefa como concluída
function marcarConcluida(codigo) {
    const tarefa = tarefas.find(function(t) {
        return t.codigo === codigo;
    });

    if (tarefa) {
        tarefa.concluida = true;

        salvarTarefas();
        listarTarefas();

        mostrarMensagem("Tarefa concluída!", "sucesso");
    }
}

// Alterar prioridade
function alterarPrioridade(codigo) {
    const tarefa = tarefas.find(function(t) {
        return t.codigo === codigo;
    });

    if (!tarefa || tarefa.concluida) {
        return;
    }

    const novaPrioridade = prompt(
        "Digite a nova prioridade:\n1 - Alta\n2 - Média\n3 - Baixa"
    );

    if (novaPrioridade === null) {
        return;
    }

    const prioridade = Number(novaPrioridade);

    if (![1, 2, 3].includes(prioridade)) {
        mostrarMensagem("Prioridade inválida! Digite 1, 2 ou 3.", "erro");
        return;
    }

    tarefa.prioridade = prioridade;

    salvarTarefas();
    listarTarefas();

    mostrarMensagem("Prioridade alterada com sucesso!", "sucesso");
}

// Salvar tarefas no localStorage
function salvarTarefas() {
    localStorage.setItem("tarefas", JSON.stringify(tarefas));
}

// Atualizar indicadores
function atualizarIndicadores() {
    const total = tarefas.length;

    const quantidadeConcluidas = tarefas.filter(function(tarefa) {
        return tarefa.concluida;
    }).length;

    const quantidadePendentes = total - quantidadeConcluidas;

    document.getElementById("totalTarefas").textContent = total;
    document.getElementById("pendentes").textContent = quantidadePendentes;
    document.getElementById("concluidas").textContent = quantidadeConcluidas;
}

// Mostrar mensagem
function mostrarMensagem(texto, tipo) {
    mensagem.textContent = texto;
    mensagem.className = tipo;

    setTimeout(function() {
        mensagem.textContent = "";
        mensagem.className = "";
    }, 3000);
}

// Evento de cadastro
form.addEventListener("submit", cadastrarTarefa);

// Carregar tarefas ao abrir a página
listarTarefas();
