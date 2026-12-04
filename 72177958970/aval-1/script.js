
let tarefas = JSON.parse(
    localStorage.getItem("tarefas")
) || [];

function salvar() {
    localStorage.setItem(
        "tarefas",
        JSON.stringify(tarefas)
    );
}

function mostrarTarefas() {
    const lista = document.getElementById("lista");
    lista.innerHTML = "";

    tarefas.forEach((tarefa, index) => {
        const item = document.createElement("li");

        if (tarefa.concluida) {
            item.classList.add("concluida");
        }

        const texto = document.createElement("span");
        texto.textContent = tarefa.nome;

        const acoes = document.createElement("div");
        acoes.className = "acoes";

        const concluir = document.createElement("button");
        concluir.textContent = "✓";
        concluir.className = "concluir";

        concluir.onclick = () => {
            tarefas[index].concluida =
                !tarefas[index].concluida;

            salvar();
            mostrarTarefas();
        };

        const excluir = document.createElement("button");
        excluir.textContent = "X";
        excluir.className = "excluir";

        excluir.onclick = () => {
            tarefas.splice(index, 1);
            salvar();
            mostrarTarefas();
        };

        acoes.append(concluir, excluir);
        item.append(texto, acoes);
        lista.appendChild(item);
    });

    const concluidas = tarefas.filter(
        t => t.concluida
    ).length;

    document.getElementById("contador").textContent =
        `${tarefas.length} tarefas | ${concluidas} concluídas`;
}

function adicionarTarefa() {
    const campo = document.getElementById("tarefa");
    const nome = campo.value.trim();

    if (nome === "") {
        alert("Digite uma tarefa!");
        return;
    }

    tarefas.push({
        nome: nome,
        concluida: false
    });

    campo.value = "";
    salvar();
    mostrarTarefas();
}

document.getElementById("tarefa").addEventListener(
    "keydown", function(event) {
        if (event.key === "Enter") {
            adicionarTarefa();
        }
    }
);

mostrarTarefas();
