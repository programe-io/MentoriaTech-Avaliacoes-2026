
let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];

const form = document.getElementById("formTarefa");
const lista = document.getElementById("listaTarefas");
const mensagem = document.getElementById("mensagem");

// Salvar tarefas
function salvarTarefas() {
    localStorage.setItem("tarefas", JSON.stringify(tarefas));
}

// Cadastrar nova tarefa
form.addEventListener("submit", function(event) {
    event.preventDefault();

    const codigo = Number(document.getElementById("codigo").value);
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

    // Verificar código repetido
    if (tarefas.some(tarefa => tarefa.codigo === codigo)) {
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

    mensagem.textContent = "Tarefa cadastrada com sucesso!";
});

// Listar tarefas
function listarTarefas() {
    lista.innerHTML = "";

    tarefas.forEach(function(tarefa, index) {
        const linha = document.createElement("tr");

        const status = tarefa.concluida
            ? "Concluída"
            : "Pendente";

        linha.innerHTML = `
            <td>${tarefa.codigo}</td>
            <td></td>
            <td>${tarefa.prioridade} - ${
                tarefa.prioridade === 1 ? "Alta" :
                tarefa.prioridade === 2 ? "Média" : "Baixa"
            }</td>
            <td class="${tarefa.concluida ? 'concluida' : 'pendente'}">
                ${status}
            </td>
            <td class="acoes">
                <button class="concluir"
                    onclick="concluirTarefa(${index})">
                    Concluir
                </button>

                <button class="alterar"
                    onclick="alterarPrioridade(${index})">
                    Alterar prioridade
                </button>
            </td>
        `;

        linha.children[1].textContent = tarefa.titulo;

        lista.appendChild(linha);
    });
}

// Marcar tarefa como concluída
function concluirTarefa(index) {
    tarefas[index].concluida = true;

    salvarTarefas();
    listarTarefas();

    mensagem.textContent = "Tarefa concluída com sucesso!";
}

// Alterar prioridade
function alterarPrioridade(index) {
    const novaPrioridade = Number(
        prompt("Digite a nova prioridade:\n1 - Alta\n2 - Média\n3 - Baixa")
    );

    if (![1, 2, 3].includes(novaPrioridade)) {
        alert("Digite uma prioridade válida entre 1 e 3!");
        return;
    }

    tarefas[index].prioridade = novaPrioridade;

    salvarTarefas();
    listarTarefas();

    mensagem.textContent = "Prioridade alterada com sucesso!";
}

// Mostrar tarefas ao abrir a página
listarTarefas();
