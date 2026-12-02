
// Lista de tarefas
let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];

// Elementos HTML
const taskForm = document.getElementById("taskForm");
const listaTarefas = document.getElementById("listaTarefas");
const mensagemVazia = document.getElementById("mensagemVazia");

// Salvar tarefas no navegador
function salvarTarefas() {
    localStorage.setItem("tarefas", JSON.stringify(tarefas));
}

// Cadastrar tarefa
taskForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const codigo = Number(document.getElementById("codigo").value);
    const titulo = document.getElementById("titulo").value.trim();
    const prioridade = Number(document.getElementById("prioridade").value);

    // Validar código
    if (!Number.isSafeInteger(codigo) || codigo <= 0) {
        alert("Informe um código válido!");
        return;
    }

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

    // Verificar código repetido
    if (tarefas.some(tarefa => tarefa.codigo === codigo)) {
        alert("Esse código já está cadastrado!");
        return;
    }

    // Criar tarefa
    const tarefa = {
        codigo: codigo,
        titulo: titulo,
        prioridade: prioridade,
        concluida: false
    };

    tarefas.push(tarefa);

    salvarTarefas();
    listarTarefas();

    taskForm.reset();

    alert("Tarefa cadastrada com sucesso!");
});

// Listar tarefas
function listarTarefas() {
    listaTarefas.innerHTML = "";

    mensagemVazia.style.display =
        tarefas.length === 0 ? "block" : "none";

    tarefas.forEach(function(tarefa) {
        const linha = document.createElement("tr");

        const prioridadeTexto = {
            1: "Alta",
            2: "Média",
            3: "Baixa"
        };

        linha.innerHTML = `
            <td>${tarefa.codigo}</td>
            <td></td>
            <td>
                <select class="prioridade-tarefa"
                    data-codigo="${tarefa.codigo}">
                    <option value="1" ${tarefa.prioridade === 1 ? "selected" : ""}>Alta</option>
                    <option value="2" ${tarefa.prioridade === 2 ? "selected" : ""}>Média</option>
                    <option value="3" ${tarefa.prioridade === 3 ? "selected" : ""}>Baixa</option>
                </select>
            </td>
            <td class="${tarefa.concluida ? "concluida" : "pendente"}">
                ${tarefa.concluida ? "Concluída" : "Pendente"}
            </td>
            <td>
                <button
                    class="${tarefa.concluida ? "btn-concluida" : "btn-concluir"}"
                    data-acao="concluir"
                    data-codigo="${tarefa.codigo}"
                    ${tarefa.concluida ? "disabled" : ""}>
                    ${tarefa.concluida ? "Concluída" : "Concluir"}
                </button>
            </td>
        `;

        // Inserir título como texto seguro
        linha.children[1].textContent = tarefa.titulo;

        listaTarefas.appendChild(linha);
    });
}

// Marcar tarefa como concluída
listaTarefas.addEventListener("click", function(event) {
    const botao = event.target.closest("button[data-acao='concluir']");

    if (!botao) return;

    const codigo = Number(botao.dataset.codigo);

    const tarefa = tarefas.find(t => t.codigo === codigo);

    if (tarefa && !tarefa.concluida) {
        tarefa.concluida = true;

        salvarTarefas();
        listarTarefas();

        alert("Tarefa concluída com sucesso!");
    }
});

// Alterar prioridade
listaTarefas.addEventListener("change", function(event) {
    if (!event.target.matches(".prioridade-tarefa")) return;

    const codigo = Number(event.target.dataset.codigo);
    const novaPrioridade = Number(event.target.value);

    if (![1, 2, 3].includes(novaPrioridade)) {
        alert("Prioridade inválida!");
        listarTarefas();
        return;
    }

    const tarefa = tarefas.find(t => t.codigo === codigo);

    if (tarefa) {
        tarefa.prioridade = novaPrioridade;

        salvarTarefas();

        alert("Prioridade alterada com sucesso!");
    }
});

// Mostrar tarefas ao abrir a página
listarTarefas();
