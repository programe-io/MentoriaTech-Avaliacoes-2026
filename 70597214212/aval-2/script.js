
let tarefas = [];
let proximoCodigo = 1;

// Cadastrar uma nova tarefa
document.getElementById("formTarefa").addEventListener("submit", function(event) {
    event.preventDefault();

    let titulo = document.getElementById("titulo").value.trim();
    let prioridade = Number(document.getElementById("prioridade").value);

    // Validar título
    if (titulo.length < 5) {
        alert("O título deve ter no mínimo 5 caracteres!");
        return;
    }

    // Validar prioridade
    if (prioridade < 1 || prioridade > 3) {
        alert("A prioridade deve ser entre 1 e 3!");
        return;
    }

    let tarefa = {
        codigo: proximoCodigo++,
        titulo: titulo,
        prioridade: prioridade,
        concluida: false
    };

    tarefas.push(tarefa);

    alert("Tarefa cadastrada com sucesso!");

    document.getElementById("formTarefa").reset();

    listarTarefas();
});

// Listar as tarefas cadastradas
function listarTarefas() {
    let lista = document.getElementById("listaTarefas");

    lista.innerHTML = "";

    if (tarefas.length === 0) {
        lista.innerHTML = "<p>Nenhuma tarefa cadastrada.</p>";
        return;
    }

    tarefas.forEach(function(tarefa) {

        let div = document.createElement("div");

        div.className = "tarefa";

        if (tarefa.concluida) {
            div.classList.add("concluida");
        }

        let titulo = document.createElement("h3");
        titulo.textContent = tarefa.titulo;

        let codigo = document.createElement("p");
        codigo.textContent = "Código: " + tarefa.codigo;

        let prioridade = document.createElement("p");

        let nomesPrioridade = {
            1: "Alta",
            2: "Média",
            3: "Baixa"
        };

        prioridade.textContent =
            "Prioridade: " + nomesPrioridade[tarefa.prioridade];

        let status = document.createElement("p");

        status.textContent = tarefa.concluida
            ? "Status: Concluída"
            : "Status: Pendente";

        div.appendChild(titulo);
        div.appendChild(codigo);
        div.appendChild(prioridade);
        div.appendChild(status);

        // Botão para concluir tarefa
        if (!tarefa.concluida) {
            let btnConcluir = document.createElement("button");

            btnConcluir.textContent = "Concluir";

            btnConcluir.addEventListener("click", function() {
                concluirTarefa(tarefa.codigo);
            });

            div.appendChild(btnConcluir);
        }

        // Seleção de nova prioridade
        let select = document.createElement("select");

        select.className = "alterar";

        select.innerHTML = `
            <option value="1">1 - Alta</option>
            <option value="2">2 - Média</option>
            <option value="3">3 - Baixa</option>
        `;

        select.value = tarefa.prioridade;

        let btnAlterar = document.createElement("button");

        btnAlterar.textContent = "Alterar prioridade";

        btnAlterar.addEventListener("click", function() {
            alterarPrioridade(tarefa.codigo, Number(select.value));
        });

        div.appendChild(select);
        div.appendChild(btnAlterar);

        lista.appendChild(div);
    });
}

// Marcar tarefa como concluída
function concluirTarefa(codigo) {

    let tarefa = tarefas.find(function(item) {
        return item.codigo === codigo;
    });

    if (tarefa) {
        tarefa.concluida = true;

        alert("Tarefa concluída com sucesso!");

        listarTarefas();
    }
}

// Alterar prioridade da tarefa
function alterarPrioridade(codigo, novaPrioridade) {

    if (novaPrioridade < 1 || novaPrioridade > 3) {
        alert("Prioridade inválida!");
        return;
    }

    let tarefa = tarefas.find(function(item) {
        return item.codigo === codigo;
    });

    if (tarefa) {
        tarefa.prioridade = novaPrioridade;

        alert("Prioridade alterada com sucesso!");

        listarTarefas();
    }
}
