
let tarefas = [];
let codigoAtual = 1;

// Cadastrar uma nova tarefa
function cadastrarTarefa() {

    let titulo = document.getElementById("titulo").value;
    let prioridade = Number(document.getElementById("prioridade").value);

    if (titulo.trim().length < 5) {
        alert("O título deve ter no mínimo 5 caracteres!");
        return;
    }

    if (prioridade < 1 || prioridade > 3) {
        alert("A prioridade deve ser entre 1 e 3!");
        return;
    }

    let tarefa = {
        codigo: codigoAtual,
        titulo: titulo,
        prioridade: prioridade,
        concluida: false
    };

    tarefas.push(tarefa);
    codigoAtual++;

    document.getElementById("titulo").value = "";

    listarTarefas();
}

// Listar tarefas cadastradas
function listarTarefas() {

    let lista = document.getElementById("listaTarefas");

    lista.innerHTML = "";

    tarefas.forEach(function(tarefa) {

        let prioridadeTexto = "";

        if (tarefa.prioridade === 1) {
            prioridadeTexto = "Alta";
        } else if (tarefa.prioridade === 2) {
            prioridadeTexto = "Média";
        } else {
            prioridadeTexto = "Baixa";
        }

        lista.innerHTML += `
            <div class="tarefa ${tarefa.concluida ? 'concluida' : ''}">

                <h3>${tarefa.titulo}</h3>

                <p>Código: ${tarefa.codigo}</p>
                <p>Prioridade: ${prioridadeTexto}</p>
                <p>Status: ${tarefa.concluida ? 'Concluída' : 'Pendente'}</p>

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
            prompt("Digite a nova prioridade (1 - Alta, 2 - Média, 3 - Baixa):")
        );

        if ([1, 2, 3].includes(novaPrioridade)) {
            tarefa.prioridade = novaPrioridade;
            listarTarefas();
        } else {
            alert("Prioridade inválida! Digite 1, 2 ou 3.");
        }
    }
}
