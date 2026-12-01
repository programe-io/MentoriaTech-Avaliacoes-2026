// Lista para armazenar as tarefas cadastradas.
const tarefas = [];

const formTarefa = document.getElementById("formTarefa");
const listaTarefas = document.getElementById("listaTarefas");
const mensagem = document.getElementById("mensagem");

// Exibe mensagens para o usuário.
function mostrarMensagem(texto, tipo) {
    mensagem.textContent = texto;
    mensagem.className = tipo;
}

// Busca uma tarefa pelo código.
function buscarTarefa(codigo) {
    return tarefas.find(
        tarefa => tarefa.codigo.toLowerCase() === codigo.trim().toLowerCase()
    );
}

// Retorna o nome da prioridade.
function nomePrioridade(valor) {
    if (valor === 1) {
        return "Alta";
    } else if (valor === 2) {
        return "Média";
    } else {
        return "Baixa";
    }
}

// Cadastra uma nova tarefa.
formTarefa.addEventListener("submit", function(event) {
    event.preventDefault();

    const codigo = document.getElementById("codigo").value.trim();
    const titulo = document.getElementById("titulo").value.trim();
    const prioridade = Number(
        document.getElementById("prioridade").value
    );

    // Validação do título.
    if (titulo.length < 5) {
        mostrarMensagem(
            "O título deve ter no mínimo 5 caracteres.",
            "erro"
        );
        return;
    }

    // Validação da prioridade.
    if (![1, 2, 3].includes(prioridade)) {
        mostrarMensagem(
            "A prioridade deve ser entre 1 e 3.",
            "erro"
        );
        return;
    }

    // Verifica se o código já existe.
    if (buscarTarefa(codigo)) {
        mostrarMensagem(
            "Já existe uma tarefa com esse código.",
            "erro"
        );
        return;
    }

    // Cria a nova tarefa.
    const novaTarefa = {
        codigo: codigo,
        titulo: titulo,
        prioridade: prioridade,
        concluida: false
    };

    tarefas.push(novaTarefa);

    listarTarefas();

    formTarefa.reset();

    mostrarMensagem(
        "Tarefa cadastrada com sucesso!",
        "sucesso"
    );
});

// Lista todas as tarefas cadastradas.
function listarTarefas() {
    listaTarefas.innerHTML = "";

    if (tarefas.length === 0) {
        listaTarefas.innerHTML =
            '<p class="vazio">Nenhuma tarefa cadastrada.</p>';
    }

    tarefas.forEach(function(tarefa) {

        const div = document.createElement("div");

        div.className = tarefa.concluida
            ? "tarefa concluida"
            : "tarefa";

        div.innerHTML = `
            <h3>${tarefa.titulo}</h3>

            <p><strong>Código:</strong> ${tarefa.codigo}</p>

            <p>
                <strong>Prioridade:</strong>
                ${nomePrioridade(tarefa.prioridade)}
            </p>

            <p class="status">
                Status:
                ${tarefa.concluida ? "Concluída" : "Pendente"}
            </p>

            <button type="button" class="concluir">
                ${tarefa.concluida ? "Tarefa concluída" : "Marcar como concluída"}
            </button>
        `;

        const botao = div.querySelector(".concluir");

        botao.disabled = tarefa.concluida;

        botao.addEventListener("click", function() {
            concluirTarefa(tarefa.codigo);
        });

        listaTarefas.appendChild(div);
    });

    atualizarResumo();
}

// Marca uma tarefa como concluída.
function concluirTarefa(codigo) {

    const tarefa = buscarTarefa(codigo);

    if (!tarefa) {
        mostrarMensagem("Tarefa não encontrada.", "erro");
        return;
    }

    if (tarefa.concluida) {
        mostrarMensagem("Essa tarefa já foi concluída.", "erro");
        return;
    }

    tarefa.concluida = true;

    listarTarefas();

    mostrarMensagem(
        "Tarefa marcada como concluída!",
        "sucesso"
    );
}

// Altera a prioridade de uma tarefa.
document.getElementById("btnAlterar").addEventListener(
    "click",
    function() {

        const codigo = document.getElementById(
            "codigoAlteracao"
        ).value.trim();

        const novaPrioridade = Number(
            document.getElementById("novaPrioridade").value
        );

        if (!codigo) {
            mostrarMensagem(
                "Informe o código da tarefa.",
                "erro"
            );
            return;
        }

        if (![1, 2, 3].includes(novaPrioridade)) {
            mostrarMensagem(
                "Prioridade inválida.",
                "erro"
            );
            return;
        }

        const tarefa = buscarTarefa(codigo);

        if (!tarefa) {
            mostrarMensagem(
                "Tarefa não encontrada.",
                "erro"
            );
            return;
        }

        tarefa.prioridade = novaPrioridade;

        listarTarefas();

        document.getElementById(
            "codigoAlteracao"
        ).value = "";

        mostrarMensagem(
            "Prioridade alterada com sucesso!",
            "sucesso"
        );
    }
);

// Atualiza o resumo das tarefas.
function atualizarResumo() {

    const total = tarefas.length;

    const concluidas = tarefas.filter(
        tarefa => tarefa.concluida
    ).length;

    document.getElementById("totalTarefas").textContent =
        `Total: ${total}`;

    document.getElementById("totalConcluidas").textContent =
        `Concluídas: ${concluidas}`;
}

// Inicializa o sistema.
listarTarefas();