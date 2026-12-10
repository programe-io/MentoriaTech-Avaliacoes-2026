
let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];

const form = document.getElementById("formTarefa");
const lista = document.getElementById("listaTarefas");

// Salvar tarefas
function salvarTarefas() {
    localStorage.setItem("tarefas", JSON.stringify(tarefas));
}

// Cadastrar tarefa
form.addEventListener("submit", function(event) {
    event.preventDefault();

    const codigo = Number(document.getElementById("codigo").value);
    const titulo = document.getElementById("titulo").value.trim();
    const prioridade = Number(document.getElementById("prioridade").value);

    if (!Number.isInteger(codigo) || codigo <= 0) {
        alert("Digite um código válido!");
        return;
    }

    if (titulo.length < 5) {
        alert("O título deve ter no mínimo 5 caracteres!");
        return;
    }

    if (![1, 2, 3].includes(prioridade)) {
        alert("A prioridade deve ser 1, 2 ou 3!");
        return;
    }

    if (tarefas.some(t => t.codigo === codigo)) {
        alert("Este código já está cadastrado!");
        return;
    }

    const tarefa = {
        codigo: codigo,
        titulo: titulo,
        prioridade: prioridade,
        concluida: false
    };

    tarefas.push(tarefa);

    salvarTarefas();
    listarTarefas();

    form.reset();

    alert("Tarefa cadastrada com sucesso!");
});

// Listar tarefas
function listarTarefas() {
    lista.innerHTML = "";

    if (tarefas.length === 0) {
        lista.innerHTML = `
            <tr>
                <td colspan="5" class="vazio">
                    Nenhuma tarefa cadastrada.
                </td>
            </tr>
        `;
    }

    tarefas.forEach(function(tarefa) {

        const linha = document.createElement("tr");

        const status = tarefa.concluida
            ? "Concluída"
            : "Pendente";

        const prioridadeTexto = {
            1: "Alta",
            2: "Média",
            3: "Baixa"
        };

        const classePrioridade = {
            1: "prioridade-alta",
            2: "prioridade-media",
            3: "prioridade-baixa"
        };

        linha.innerHTML = `
            <td>${tarefa.codigo}</td>
            <td></td>
            <td class="${classePrioridade[tarefa.prioridade]}">
                ${prioridadeTexto[tarefa.prioridade]}
            </td>
            <td class="${tarefa.concluida
                ? 'status-concluida'
                : 'status-pendente'}">
                ${status}
            </td>
            <td>
                <button class="btn-concluir"
                    ${tarefa.concluida ? "disabled" : ""}
                    onclick="concluirTarefa(${tarefa.codigo})">
                    Concluir
                </button>

                <button class="btn-prioridade"
                    onclick="alterarPrioridade(${tarefa.codigo})">
                    Prioridade
                </button>

                <button class="btn-excluir"
                    onclick="excluirTarefa(${tarefa.codigo})">
                    Excluir
                </button>
            </td>
        `;

        linha.children[1].textContent = tarefa.titulo;

        lista.appendChild(linha);
    });

    atualizarResumo();
}

// Marcar tarefa como concluída
function concluirTarefa(codigo) {
    const tarefa = tarefas.find(t => t.codigo === codigo);

    if (!tarefa) return;

    tarefa.concluida = true;

    salvarTarefas();
    listarTarefas();

    alert("Tarefa concluída com sucesso!");
}

// Alterar prioridade
function alterarPrioridade(codigo) {
    const tarefa = tarefas.find(t => t.codigo === codigo);

    if (!tarefa) return;

    const novaPrioridade = Number(
        prompt(
            "Digite a nova prioridade:\n1 - Alta\n2 - Média\n3 - Baixa",
            tarefa.prioridade
        )
    );

    if (![1, 2, 3].includes(novaPrioridade)) {
        alert("Prioridade inválida! Escolha 1, 2 ou 3.");
        return;
    }

    tarefa.prioridade = novaPrioridade;

    salvarTarefas();
    listarTarefas();

    alert("Prioridade alterada com sucesso!");
}

// Excluir tarefa
function excluirTarefa(codigo) {
    if (!confirm("Deseja excluir esta tarefa?")) return;

    tarefas = tarefas.filter(t => t.codigo !== codigo);

    salvarTarefas();
    listarTarefas();
}

// Atualizar resumo
function atualizarResumo() {
    document.getElementById("totalTarefas").textContent =
        tarefas.length;

    document.getElementById("pendentes").textContent =
        tarefas.filter(t => !t.concluida).length;

    document.getElementById("concluidas").textContent =
        tarefas.filter(t => t.concluida).length;
}

// Iniciar sistema
listarTarefas();
