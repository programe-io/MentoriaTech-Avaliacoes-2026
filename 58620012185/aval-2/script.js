
// Array que armazena as tarefas
let tarefas = [];

// Variável para gerar os códigos
let proximoCodigo = 1;

// Função para cadastrar tarefas
function cadastrarTarefa() {

    try {
        let titulo = document.getElementById("titulo").value.trim();
        let prioridade = document.getElementById("prioridade").value;

        // Verifica se os campos foram preenchidos
        if (titulo === "" || prioridade === "") {
            throw new Error("Preencha todos os campos!");
        }

        // Criação do objeto tarefa
        let novaTarefa = {
            codigo: proximoCodigo,
            titulo: titulo,
            prioridade: prioridade,
            status: "Pendente"
        };

        // Adiciona a tarefa ao array
        tarefas.push(novaTarefa);

        proximoCodigo++;

        document.getElementById("titulo").value = "";
        document.getElementById("prioridade").value = "";

        document.getElementById("mensagem").innerText =
            "Tarefa cadastrada com sucesso! 💜";

        listarTarefas();

    } catch (erro) {
        document.getElementById("mensagem").innerText =
            "Erro: " + erro.message;
    }
}

// Função para listar as tarefas
function listarTarefas() {

    let lista = document.getElementById("listaTarefas");

    lista.innerHTML = "";

    // Verifica se existem tarefas cadastradas
    if (tarefas.length === 0) {
        lista.innerHTML = "<p>Nenhuma tarefa cadastrada.</p>";
        return;
    }

    // Percorre o array utilizando forEach
    tarefas.forEach(function(tarefa) {

        let classe = tarefa.status === "Concluída" ? "concluida" : "";

        lista.innerHTML += `
            <div class="tarefa ${classe}">
                <h3>${tarefa.titulo}</h3>

                <p><strong>Código:</strong> ${tarefa.codigo}</p>

                <p><strong>Prioridade:</strong> ${tarefa.prioridade}</p>

                <p><strong>Status:</strong> ${tarefa.status}</p>

                <button onclick="concluirTarefa(${tarefa.codigo})"
                    ${tarefa.status === "Concluída" ? "disabled" : ""}>
                    ${tarefa.status === "Concluída" ? "Concluída ✓" : "Marcar como concluída"}
                </button>
            </div>
        `;
    });
}

// Função para concluir uma tarefa
function concluirTarefa(codigo) {

    try {

        // Procura a tarefa pelo código
        let tarefa = tarefas.find(function(item) {
            return item.codigo === codigo;
        });

        // Tratamento de erro
        if (!tarefa) {
            throw new Error("Tarefa não encontrada!");
        }

        if (tarefa.status === "Concluída") {
            throw new Error("Essa tarefa já foi concluída!");
        }

        // Modifica o status da tarefa
        tarefa.status = "Concluída";

        document.getElementById("mensagem").innerText =
            "Parabéns! Tarefa concluída! 🎉";

        listarTarefas();

    } catch (erro) {
        document.getElementById("mensagem").innerText =
            "Erro: " + erro.message;
    }
}

// Exibe a lista inicial
listarTarefas();
