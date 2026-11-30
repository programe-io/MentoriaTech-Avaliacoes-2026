
let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];

const formulario = document.getElementById("formTarefa");
const lista = document.getElementById("listaTarefas");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const titulo = document.getElementById("titulo").value.trim();
    const prioridade = document.getElementById("prioridade").value;

    if (titulo.length < 5) {
        alert("O título precisa ter pelo menos 5 caracteres!");
        return;
    }

    const tarefa = {
        codigo: Date.now(),
        titulo: titulo,
        prioridade: prioridade,
        concluida: false
    };

    tarefas.push(tarefa);

    salvar();
    formulario.reset();
    atualizarTela();
});

function salvar() {
    localStorage.setItem("tarefas", JSON.stringify(tarefas));
}

function atualizarTela() {
    lista.innerHTML = "";

    if (tarefas.length === 0) {
        lista.innerHTML = '<p class="vazio">Nenhuma tarefa cadastrada.</p>';
    }

    tarefas.forEach(function(tarefa) {

        const prioridadeTexto = {
            "1": "Alta",
            "2": "Média",
            "3": "Baixa"
        };

        const classe = {
            "1": "alta",
            "2": "media",
            "3": "baixa"
        };

        const elemento = document.createElement("div");

        elemento.className = "tarefa " +
            classe[tarefa.prioridade] +
            (tarefa.concluida ? " finalizada" : "");

        elemento.innerHTML = `
            <h3>${escapar(tarefa.titulo)}</h3>

            <p>Código: ${tarefa.codigo}</p>

            <p>Prioridade: ${prioridadeTexto[tarefa.prioridade]}</p>

            <p>Status: ${tarefa.concluida ? "Concluída" : "Pendente"}</p>

            <div class="acoes">

                <button class="concluir"
                    onclick="concluirTarefa(${tarefa.codigo})">
                    ${tarefa.concluida ? "Reabrir" : "Concluir"}
                </button>

                <button class="alterar"
                    onclick="alterarPrioridade(${tarefa.codigo})">
                    Alterar prioridade
                </button>

                <button class="excluir"
                    onclick="excluirTarefa(${tarefa.codigo})">
                    Excluir
                </button>

            </div>
        `;

        lista.appendChild(elemento);
    });

    document.getElementById("total").textContent = tarefas.length;

    document.getElementById("pendentes").textContent =
        tarefas.filter(t => !t.concluida).length;

    document.getElementById("concluidas").textContent =
        tarefas.filter(t => t.concluida).length;
}

function escapar(texto) {
    const elemento = document.createElement("span");
    elemento.textContent = texto;
    return elemento.innerHTML;
}

function concluirTarefa(codigo) {
    const tarefa = tarefas.find(t => t.codigo === codigo);

    if (tarefa) {
        tarefa.concluida = !tarefa.concluida;
        salvar();
        atualizarTela();
    }
}

function alterarPrioridade(codigo) {
    const tarefa = tarefas.find(t => t.codigo === codigo);

    if (!tarefa) return;

    const novaPrioridade = prompt(
        "Escolha a nova prioridade:\n1 - Alta\n2 - Média\n3 - Baixa"
    );

    if (!["1", "2", "3"].includes(novaPrioridade)) {
        alert("Prioridade inválida!");
        return;
    }

    tarefa.prioridade = novaPrioridade;

    salvar();
    atualizarTela();

    alert("Prioridade alterada com sucesso!");
}

function excluirTarefa(codigo) {
    if (!confirm("Deseja realmente excluir esta tarefa?")) {
        return;
    }

    tarefas = tarefas.filter(t => t.codigo !== codigo);

    salvar();
    atualizarTela();
}

atualizarTela();
