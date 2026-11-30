
let tarefas = [];
let proximoCodigo = 1;

// Cadastrar uma nova tarefa
function cadastrarTarefa() {
    let titulo = document.getElementById("titulo").value.trim();
    let prioridade = Number(document.getElementById("prioridade").value);

    // Validar título
    if (titulo.length < 5) {
        alert("O título deve ter pelo menos 5 caracteres.");
        return;
    }

    // Validar prioridade
    if (prioridade < 1 || prioridade > 3) {
        alert("A prioridade deve ser entre 1 e 3.");
        return;
    }

    let novaTarefa = {
        codigo: proximoCodigo,
        titulo: titulo,
        prioridade: prioridade,
        concluida: false
    };

    tarefas.push(novaTarefa);
    proximoCodigo++;

    document.getElementById("titulo").value = "";

    listarTarefas();
}

// Listar tarefas cadastradas
function listarTarefas() {
    let lista = document.getElementById("tarefas");
    lista.innerHTML = "";

    if (tarefas.length === 0) {
        lista.innerHTML = '<p class="sem-tarefas">Nenhuma tarefa cadastrada.</p>';
        return;
    }

    tarefas.forEach(function(tarefa) {
        let div = document.createElement("div");

        div.className = "tarefa";

        if (tarefa.concluida) {
            div.classList.add("concluida");
        }

        let textoPrioridade = "";

        if (tarefa.prioridade === 1) {
            textoPrioridade = "Alta";
        } else if (tarefa.prioridade === 2) {
            textoPrioridade = "Média";
        } else {
            textoPrioridade = "Baixa";
        }

        div.innerHTML = `
            <h3>${tarefa.titulo}</h3>
            <p>Código: ${tarefa.codigo}</p>
            <p>Prioridade: ${textoPrioridade}</p>
            <p>Status: ${tarefa.concluida ? "Concluída" : "Pendente"}</p>

            <label>Alterar prioridade:</label>

            <select onchange="alterarPrioridade(${tarefa.codigo}, this.value)">
                <option value="1" ${tarefa.prioridade === 1 ? "selected" : ""}>Alta</option>
                <option value="2" ${tarefa.prioridade === 2 ? "selected" : ""}>Média</option>
                <option value="3" ${tarefa.prioridade === 3 ? "selected" : ""}>Baixa</option>
            </select>

            <button class="botao-concluir"
                onclick="concluirTarefa(${tarefa.codigo})">
                ${tarefa.concluida ? "Reabrir tarefa" : "Concluir tarefa"}
            </button>

            <button class="botao-excluir"
                onclick="excluirTarefa(${tarefa.codigo})">
                Excluir tarefa
            </button>
        `;

        lista.appendChild(div);
    });
}

// Marcar tarefa como concluída ou reabrir
function concluirTarefa(codigo) {
    let tarefa = tarefas.find(function(t) {
        return t.codigo === codigo;
    });

    if (tarefa) {
        tarefa.concluida = !tarefa.concluida;
    }

    listarTarefas();
}

// Alterar prioridade
function alterarPrioridade(codigo, novaPrioridade) {
    let tarefa = tarefas.find(function(t) {
        return t.codigo === codigo;
    });

    if (tarefa) {
        tarefa.prioridade = Number(novaPrioridade);
    }

    listarTarefas();
}

// Excluir tarefa
function excluirTarefa(codigo) {
    tarefas = tarefas.filter(function(tarefa) {
        return tarefa.codigo !== codigo;
    });

    listarTarefas();
}

// Mostrar a lista inicialmente
listarTarefas();
