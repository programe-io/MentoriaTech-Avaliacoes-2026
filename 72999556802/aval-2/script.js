
let tarefas = [];

function adicionarTarefa() {
    let campo = document.getElementById("tarefa");
    let nome = campo.value.trim();

    if (nome === "") {
        alert("Digite uma tarefa!");
        return;
    }

    let novaTarefa = {
        nome: nome,
        concluida: false
    };

    tarefas.push(novaTarefa);

    campo.value = "";

    mostrarTarefas();
}

function mostrarTarefas() {
    let lista = document.getElementById("listaTarefas");

    lista.innerHTML = "";

    tarefas.forEach((tarefa, index) => {

        let item = document.createElement("li");

        let texto = document.createElement("span");
        texto.textContent = tarefa.nome;

        if (tarefa.concluida) {
            texto.classList.add("concluida");
        }

        texto.onclick = function() {
            concluirTarefa(index);
        };

        let botaoExcluir = document.createElement("button");
        botaoExcluir.textContent = "Excluir";

        botaoExcluir.onclick = function() {
            excluirTarefa(index);
        };

        item.appendChild(texto);
        item.appendChild(botaoExcluir);

        lista.appendChild(item);
    });

    atualizarResumo();
}

function concluirTarefa(index) {
    tarefas[index].concluida =
        !tarefas[index].concluida;

    mostrarTarefas();
}

function excluirTarefa(index) {
    tarefas.splice(index, 1);

    mostrarTarefas();
}

function limparTarefas() {
    if (confirm("Deseja excluir todas as tarefas?")) {
        tarefas = [];
        mostrarTarefas();
    }
}

function atualizarResumo() {
    let total = tarefas.length;

    let concluidas = tarefas.filter(
        tarefa => tarefa.concluida
    ).length;

    let pendentes = total - concluidas;

    document.getElementById("total").textContent = total;

    document.getElementById("concluidas").textContent =
        concluidas;

    document.getElementById("pendentes").textContent =
        pendentes;
}

mostrarTarefas();
