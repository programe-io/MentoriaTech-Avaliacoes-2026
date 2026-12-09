
// Carregar tarefas salvas no navegador
let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];

// Cadastrar nova tarefa
document.getElementById("formTarefa").addEventListener("submit", function(event) {

    event.preventDefault();

    let codigo = Number(document.getElementById("codigo").value);
    let titulo = document.getElementById("titulo").value.trim();
    let prioridade = Number(document.getElementById("prioridade").value);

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
        alert("Este código já está cadastrado!");
        return;
    }

    // Criar objeto da tarefa
    let tarefa = {
        codigo: codigo,
        titulo: titulo,
        prioridade: prioridade,
        concluida: false
    };

    // Adicionar tarefa
    tarefas.push(tarefa);

    salvarTarefas();

    this.reset();

    alert("Tarefa cadastrada com sucesso!");

});


// Salvar tarefas no localStorage
function salvarTarefas() {

    localStorage.setItem("tarefas", JSON.stringify(tarefas));

    listarTarefas();

}


// Listar tarefas cadastradas
function listarTarefas() {

    let lista = document.getElementById("listaTarefas");

    lista.innerHTML = "";

    tarefas.forEach((tarefa, index) => {

        let status = tarefa.concluida
            ? "Concluída"
            : "Pendente";

        let classeStatus = tarefa.concluida
            ? "concluida"
            : "pendente";

        let prioridadeTexto = {
            1: "Alta",
            2: "Média",
            3: "Baixa"
        };

        lista.innerHTML += `
            <tr>

                <td>${tarefa.codigo}</td>

                <td>${tarefa.titulo}</td>

                <td>
                    ${tarefa.prioridade} -
                    ${prioridadeTexto[tarefa.prioridade]}
                </td>

                <td class="${classeStatus}">
                    ${status}
                </td>

                <td>
                    <div class="acoes">

                        <button
                            class="btn-concluir"
                            onclick="marcarConcluida(${index})"
                            ${tarefa.concluida ? "disabled" : ""}>
                            Concluir
                        </button>

                        <button
                            class="btn-prioridade"
                            onclick="alterarPrioridade(${index})">
                            Alterar Prioridade
                        </button>

                    </div>
                </td>

            </tr>
        `;

    });

}


// Marcar tarefa como concluída
function marcarConcluida(index) {

    tarefas[index].concluida = true;

    salvarTarefas();

    alert("Tarefa marcada como concluída!");

}


// Alterar prioridade da tarefa
function alterarPrioridade(index) {

    let novaPrioridade = prompt(
        "Digite a nova prioridade:\n1 - Alta\n2 - Média\n3 - Baixa"
    );

    if (novaPrioridade === null || novaPrioridade.trim() === "") {
        return;
    }

    novaPrioridade = Number(novaPrioridade);

    // Validar nova prioridade
    if (![1, 2, 3].includes(novaPrioridade)) {

        alert("Prioridade inválida! Digite 1, 2 ou 3.");

        return;
    }

    tarefas[index].prioridade = novaPrioridade;

    salvarTarefas();

    alert("Prioridade alterada com sucesso!");

}


// Mostrar tarefas ao abrir a página
listarTarefas();
