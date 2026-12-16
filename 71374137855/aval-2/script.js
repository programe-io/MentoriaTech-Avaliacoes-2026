
let tarefas = [];

const formulario = document.getElementById("formTarefa");
const lista = document.getElementById("listaTarefas");

// Cadastrar nova tarefa
formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const codigo = document.getElementById("codigo").value.trim();
    const titulo = document.getElementById("titulo").value.trim();
    const prioridade = Number(document.getElementById("prioridade").value);

    // Validar título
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

    const tarefa = {
        codigo: codigo,
        titulo: titulo,
        prioridade: prioridade,
        concluida: false
    };

    tarefas.push(tarefa);

    formulario.reset();

    listarTarefas();
});

// Listar tarefas cadastradas
function listarTarefas() {
    lista.innerHTML = "";

    tarefas.forEach((tarefa, indice) => {

        const linha = document.createElement("tr");

        linha.innerHTML = `
            <td>${tarefa.codigo}</td>

            <td>${tarefa.titulo}</td>

            <td>${tarefa.prioridade}</td>

            <td class="${tarefa.concluida ? 'concluida' : ''}">
                ${tarefa.concluida ? 'Concluída' : 'Pendente'}
            </td>

            <td>
                <button onclick="concluirTarefa(${indice})">
                    Concluir
                </button>

                <button onclick="alterarPrioridade(${indice})">
                    Alterar Prioridade
                </button>
            </td>
        `;

        lista.appendChild(linha);
    });
}

// Marcar tarefa como concluída
function concluirTarefa(indice) {

    if (tarefas[indice].concluida) {
        alert("Essa tarefa já foi concluída!");
        return;
    }

    tarefas[indice].concluida = true;

    listarTarefas();
}

// Alterar prioridade da tarefa
function alterarPrioridade(indice) {

    const novaPrioridade = prompt(
        "Digite a nova prioridade:\n1 - Alta\n2 - Média\n3 - Baixa"
    );

    if (novaPrioridade === null || novaPrioridade.trim() === "") {
        return;
    }

    const prioridade = Number(novaPrioridade);

    if (![1, 2, 3].includes(prioridade)) {
        alert("Prioridade inválida! Escolha 1, 2 ou 3.");
        return;
    }

    tarefas[indice].prioridade = prioridade;

    listarTarefas();
}
