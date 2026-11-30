
const formTarefa = document.getElementById("formTarefa");
const listaTarefas = document.getElementById("listaTarefas");

let tarefas = [];
let proximoCodigo = 1;

// Cadastro de tarefa
formTarefa.addEventListener("submit", function(event) {
    event.preventDefault();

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

    const tarefa = {
        codigo: proximoCodigo++,
        titulo: titulo,
        prioridade: prioridade,
        concluida: false
    };

    tarefas.push(tarefa);

    formTarefa.reset();

    mostrarTarefas();
});

// Listar tarefas
function mostrarTarefas() {
    listaTarefas.innerHTML = "";

    if (tarefas.length === 0) {
        listaTarefas.innerHTML =
            '<p class="mensagem-vazia">Nenhuma tarefa cadastrada.</p>';
        return;
    }

    tarefas.forEach(function(tarefa, index) {
        const div = document.createElement("div");

        div.className = tarefa.concluida
            ? "tarefa concluida"
            : "tarefa";

        let textoPrioridade = "";

        if (tarefa.prioridade === 1) {
            textoPrioridade = "Alta";
        } else if (tarefa.prioridade === 2) {
            textoPrioridade = "Média";
        } else {
            textoPrioridade = "Baixa";
        }

        let textoStatus = tarefa.concluida
            ? "Concluída"
            : "Pendente";

        div.innerHTML = `
            <h3>${escapeHTML(tarefa.titulo)}</h3>

            <p><strong>Código:</strong> ${tarefa.codigo}</p>

            <p>
                <strong>Prioridade:</strong>
                ${tarefa.prioridade} - ${textoPrioridade}
            </p>

            <p class="status">
                <strong>Status:</strong> ${textoStatus}
            </p>

            <div class="acoes">
                <button class="btn-concluir"
                    onclick="marcarConcluida(${index})">
                    ${tarefa.concluida
                        ? "Reabrir Tarefa"
                        : "Marcar como Concluída"}
                </button>

                <button class="btn-prioridade"
                    onclick="alterarPrioridade(${index})">
                    Alterar Prioridade
                </button>
            </div>
        `;

        listaTarefas.appendChild(div);
    });
}

// Marcar tarefa como concluída ou reabrir
function marcarConcluida(index) {
    tarefas[index].concluida = !tarefas[index].concluida;

    mostrarTarefas();
}

// Alterar prioridade
function alterarPrioridade(index) {
    const novaPrioridade = prompt(
        "Digite a nova prioridade:\n1 - Alta\n2 - Média\n3 - Baixa"
    );

    if (novaPrioridade === null || novaPrioridade.trim() === "") {
        return;
    }

    const prioridade = Number(novaPrioridade);

    if (![1, 2, 3].includes(prioridade)) {
        alert("Prioridade inválida! Digite 1, 2 ou 3.");
        return;
    }

    tarefas[index].prioridade = prioridade;

    mostrarTarefas();
}

// Evita interpretar texto digitado como HTML
function escapeHTML(texto) {
    return String(texto).replace(/[&<>"']/g, function(caractere) {
        const caracteres = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return caracteres[caractere];
    });
}

// Mostrar tela inicial
mostrarTarefas();
