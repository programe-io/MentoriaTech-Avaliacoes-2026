
let tarefas = [];

let proximoCodigo = 1;

// Cadastrar uma nova tarefa
function cadastrarTarefa() {

    let titulo = document.getElementById("titulo").value;
    let prioridade = Number(document.getElementById("prioridade").value);

    // Validar título
    if (titulo.trim().length < 5) {
        alert("O título deve ter no mínimo 5 caracteres!");
        return;
    }

    // Validar prioridade
    if (prioridade < 1 || prioridade > 3 || !prioridade) {
        alert("A prioridade deve ser 1, 2 ou 3!");
        return;
    }

    let tarefa = {
        codigo: proximoCodigo,
        titulo: titulo,
        prioridade: prioridade,
        concluida: false
    };

    tarefas.push(tarefa);

    proximoCodigo++;

    document.getElementById("titulo").value = "";
    document.getElementById("prioridade").value = "";

    listarTarefas();
}

// Listar tarefas cadastradas
function listarTarefas() {

    let lista = document.getElementById("listaTarefas");

    lista.innerHTML = "";

    if (tarefas.length === 0) {
        lista.innerHTML = "<p>Nenhuma tarefa cadastrada.</p>";
        return;
    }

    tarefas.forEach(function(tarefa) {

        let status = tarefa.concluida
            ? "Concluída"
            : "Pendente";

        let prioridadeTexto = {
            1: "Alta",
            2: "Média",
            3: "Baixa"
        };

        lista.innerHTML += `
            <div class="tarefa">

                <p><strong>Código:</strong> ${tarefa.codigo}</p>

                <p><strong>Título:</strong> ${tarefa.titulo}</p>

                <p><strong>Prioridade:</strong>
                ${tarefa.prioridade} - ${prioridadeTexto[tarefa.prioridade]}</p>

                <p><strong>Status:</strong>
                <span class="${tarefa.concluida ? 'concluida' : ''}">
                    ${status}
                </span>
                </p>

                <div class="acoes">

                    <button class="concluir"
                    onclick="concluirTarefa(${tarefa.codigo})">
                        Concluir
                    </button>

                    <button class="alterar"
                    onclick="alterarPrioridade(${tarefa.codigo})">
                        Alterar Prioridade
                    </button>

                </div>

            </div>
        `;
    });
}

// Marcar tarefa como concluída
function concluirTarefa(codigo) {

    let tarefa = tarefas.find(t => t.codigo === codigo);

    if (tarefa) {

        tarefa.concluida = true;

        listarTarefas();

    }
}

// Alterar prioridade da tarefa
function alterarPrioridade(codigo) {

    let tarefa = tarefas.find(t => t.codigo === codigo);

    if (tarefa) {

        let novaPrioridade = Number(
            prompt("Digite a nova prioridade:\n1 - Alta\n2 - Média\n3 - Baixa")
        );

        if (![1, 2, 3].includes(novaPrioridade)) {
            alert("Prioridade inválida! Digite 1, 2 ou 3.");
            return;
        }

        tarefa.prioridade = novaPrioridade;

        listarTarefas();

    }
}

// Mostrar lista inicial
listarTarefas();
