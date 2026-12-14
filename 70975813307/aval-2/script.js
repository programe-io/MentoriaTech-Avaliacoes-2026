
// Array que armazena as tarefas
let tarefas = [];

// Capturar elementos HTML
const formTarefa = document.getElementById("formTarefa");
const listaTarefas = document.getElementById("listaTarefas");


// CADASTRAR TAREFA
formTarefa.addEventListener("submit", function(event) {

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
        alert("A prioridade deve ser 1, 2 ou 3!");
        return;
    }

    // Verificar código duplicado
    const existe = tarefas.find(t => t.codigo === codigo);

    if (existe) {
        alert("Já existe uma tarefa com esse código!");
        return;
    }

    // Criar objeto da tarefa
    const tarefa = {
        codigo: codigo,
        titulo: titulo,
        prioridade: prioridade,
        concluida: false
    };

    // Adicionar ao array
    tarefas.push(tarefa);

    alert("Tarefa cadastrada com sucesso!");

    formTarefa.reset();

    render();

});


// LISTAR TAREFAS
function render() {

    listaTarefas.innerHTML = "";

    tarefas.forEach(function(tarefa) {

        const linha = document.createElement("tr");

        linha.innerHTML = `
            <td>${tarefa.codigo}</td>

            <td>${tarefa.titulo}</td>

            <td>${tarefa.prioridade} - ${
                tarefa.prioridade === 1 ? "Alta" :
                tarefa.prioridade === 2 ? "Média" : "Baixa"
            }</td>

            <td class="${tarefa.concluida ? 'concluida' : 'pendente'}">
                ${tarefa.concluida ? "Concluída" : "Pendente"}
            </td>

            <td>
                <button class="concluir"
                    data-acao="concluir"
                    data-id="${tarefa.codigo}">
                    ${tarefa.concluida ? "Retomar" : "Concluir"}
                </button>

                <button class="alterar"
                    data-acao="prioridade"
                    data-id="${tarefa.codigo}">
                    Alterar prioridade
                </button>
            </td>
        `;

        listaTarefas.appendChild(linha);

    });

}


// DELEGAÇÃO DE EVENTOS
listaTarefas.addEventListener("click", function(event) {

    const botao = event.target.closest("button");

    if (!botao) return;

    const codigo = Number(botao.dataset.id);
    const acao = botao.dataset.acao;

    const tarefa = tarefas.find(t => t.codigo === codigo);

    if (!tarefa) return;


    // MARCAR COMO CONCLUÍDA OU RETOMAR
    if (acao === "concluir") {

        tarefa.concluida = !tarefa.concluida;

        alert(
            tarefa.concluida
            ? "Tarefa concluída!"
            : "Tarefa retomada!"
        );

    }


    // ALTERAR PRIORIDADE
    else if (acao === "prioridade") {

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

        tarefa.prioridade = prioridade;

        alert("Prioridade alterada com sucesso!");

    }

    render();

});
