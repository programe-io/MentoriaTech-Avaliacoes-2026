let tarefas = [];

function adicionarTarefa() {
    const campo = document.getElementById("tarefa");
    const texto = campo.value.trim();

    if (texto === "") {
        alert("Digite uma tarefa!");
        return;
    }

    tarefas.push({
        nome: texto,
        concluida: false
    });

    campo.value = "";

    mostrarTarefas();
}

function mostrarTarefas() {
    const lista = document.getElementById("listaTarefas");

    lista.innerHTML = "";

    tarefas.forEach((tarefa, index) => {
        const item = document.createElement("li");

        if (tarefa.concluida) {
            item.classList.add("concluida");
        }

        const nome = document.createElement("span");
        nome.textContent = tarefa.nome;

        const concluir = document.createElement("button");
        concluir.textContent = tarefa.concluida ? "Desfazer" : "Concluir";
        concluir.className = "concluir";

        concluir.onclick = () => {
            tarefas[index].concluida = !tarefas[index].concluida;
            mostrarTarefas();
        };

        const excluir = document.createElement("button");
        excluir.textContent = "Excluir";
        excluir.className = "excluir";

        excluir.onclick = () => {
            tarefas.splice(index, 1);
            mostrarTarefas();
        };

        item.appendChild(nome);
        item.appendChild(concluir);
        item.appendChild(excluir);

        lista.appendChild(item);
    });

    const concluidas = tarefas.filter(t => t.concluida).length;

    document.getElementById("contador").textContent =
        `Tarefas concluídas: ${concluidas} de ${tarefas.length}`;
}