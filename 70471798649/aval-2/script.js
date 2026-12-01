
let tarefas = [];

function adicionarTarefa() {
    const titulo = document.getElementById("titulo").value;
    const disciplina = document.getElementById("disciplina").value;
    const prazo = document.getElementById("prazo").value;

    if (titulo === "" || disciplina === "" || prazo === "") {
        alert("Preencha todos os campos!");
        return;
    }

    const tarefa = {
        id: Date.now(),
        titulo: titulo,
        disciplina: disciplina,
        prazo: prazo,
        concluida: false
    };

    tarefas.push(tarefa);

    document.getElementById("titulo").value = "";
    document.getElementById("disciplina").value = "";
    document.getElementById("prazo").value = "";

    mostrarTarefas();
}

function mostrarTarefas() {
    const lista = document.getElementById("listaTarefas");

    lista.innerHTML = "";

    if (tarefas.length === 0) {
        lista.innerHTML = "<p>Nenhuma tarefa cadastrada.</p>";
        return;
    }

    tarefas.forEach(function(tarefa) {
        const div = document.createElement("div");

        div.className = tarefa.concluida
            ? "tarefa concluida"
            : "tarefa";

        div.innerHTML = `
            <h3>${tarefa.titulo}</h3>
            <p>Disciplina: ${tarefa.disciplina}</p>
            <p>Prazo: ${tarefa.prazo}</p>

            <button onclick="concluirTarefa(${tarefa.id})">
                ${tarefa.concluida ? "Reabrir" : "Concluir"}
            </button>

            <button onclick="excluirTarefa(${tarefa.id})">
                Excluir
            </button>
        `;

        lista.appendChild(div);
    });
}

function concluirTarefa(id) {
    const tarefa = tarefas.find(function(item) {
        return item.id === id;
    });

    if (tarefa) {
        tarefa.concluida = !tarefa.concluida;
        mostrarTarefas();
    }
}

function excluirTarefa(id) {
    tarefas = tarefas.filter(function(tarefa) {
        return tarefa.id !== id;
    });

    mostrarTarefas();
}

mostrarTarefas();
