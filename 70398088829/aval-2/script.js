
let tarefas = [];

function adicionarTarefa() {
    const campo = document.getElementById("tarefa");
    const prioridade = document.getElementById("prioridade").value;

    const nome = campo.value.trim();

    if (nome === "") {
        alert("Digite uma tarefa!");
        return;
    }

    const novaTarefa = {
        nome: nome,
        prioridade: prioridade,
        concluida: false
    };

    tarefas.push(novaTarefa);

    campo.value = "";

    atualizarLista();
}

function atualizarLista() {
    const lista = document.getElementById("listaTarefas");

    lista.innerHTML = "";

    tarefas.forEach((tarefa, index) => {
        const item = document.createElement("li");

        const texto = document.createElement("span");
        texto.textContent = tarefa.nome + " - " + tarefa.prioridade;

        if (tarefa.concluida) {
            texto.classList.add("concluida");
        }

        const classe = tarefa.prioridade.toLowerCase();
        texto.classList.add(classe);

        const botaoConcluir = document.createElement("button");
        botaoConcluir.textContent = tarefa.concluida ? "Desfazer" : "Concluir";
        botaoConcluir.className = "concluir";
        botaoConcluir.onclick = function() {
            concluirTarefa(index);
        };

        const botaoRemover = document.createElement("button");
        botaoRemover.textContent = "Excluir";
        botaoRemover.className = "remover";
        botaoRemover.onclick = function() {
            removerTarefa(index);
        };

        item.appendChild(texto);
        item.appendChild(botaoConcluir);
        item.appendChild(botaoRemover);

        lista.appendChild(item);
    });

    atualizarResumo();
}

function concluirTarefa(index) {
    tarefas[index].concluida = !tarefas[index].concluida;
    atualizarLista();
}

function removerTarefa(index) {
    tarefas.splice(index, 1);
    atualizarLista();
}

function atualizarResumo() {
    const total = tarefas.length;

    const concluidas = tarefas.filter(
        tarefa => tarefa.concluida
    ).length;

    const pendentes = total - concluidas;

    document.getElementById("total").textContent = total;
    document.getElementById("concluidas").textContent = concluidas;
    document.getElementById("pendentes").textContent = pendentes;
}
