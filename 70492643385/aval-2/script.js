
let tarefas = [];

function adicionarTarefa() {
    const campo = document.getElementById("tarefa");
    const categoria = document.getElementById("categoria").value;
    const nome = campo.value.trim();

    if (nome === "") {
        alert("Digite uma tarefa!");
        return;
    }

    tarefas.push({
        nome: nome,
        categoria: categoria,
        concluida: false
    });

    campo.value = "";
    mostrarTarefas();
}

function mostrarTarefas() {
    const lista = document.getElementById("lista");
    lista.innerHTML = "";

    tarefas.forEach((tarefa, index) => {
        const item = document.createElement("li");

        const texto = document.createElement("span");
        texto.textContent = tarefa.nome + " - " + tarefa.categoria;

        if (tarefa.concluida) {
            texto.classList.add("concluida");
        }

        texto.onclick = () => concluirTarefa(index);

        const excluir = document.createElement("button");
        excluir.textContent = "Excluir";
        excluir.classList.add("excluir");
        excluir.onclick = () => excluirTarefa(index);

        item.appendChild(texto);
        item.appendChild(excluir);
        lista.appendChild(item);
    });
}

function concluirTarefa(index) {
    tarefas[index].concluida = !tarefas[index].concluida;
    mostrarTarefas();
}

function excluirTarefa(index) {
    tarefas.splice(index, 1);
    mostrarTarefas();
}
