
let tarefas = [];

function adicionarTarefa(descricao) {
    if (descricao.trim() === "") {
        alert("Digite uma tarefa!");
        return;
    }

    const tarefa = {
        id: Date.now(),
        descricao: descricao,
        concluida: false
    };

    tarefas.push(tarefa);
    render();
}

function concluirTarefa(id) {
    tarefas = tarefas.map(tarefa => {
        if (tarefa.id === id) {
            tarefa.concluida = !tarefa.concluida;
        }

        return tarefa;
    });

    render();
}

function removerTarefa(id) {
    tarefas = tarefas.filter(tarefa => tarefa.id !== id);
    render();
}

function render() {
    const lista = document.getElementById("lista-tarefas");

    lista.innerHTML = "";

    tarefas.forEach(tarefa => {
        const item = document.createElement("li");

        item.innerHTML = `
            <span style="text-decoration: ${
                tarefa.concluida ? "line-through" : "none"
            }">
                ${tarefa.descricao}
            </span>

            <button onclick="concluirTarefa(${tarefa.id})">
                Concluir
            </button>

            <button onclick="removerTarefa(${tarefa.id})">
                Excluir
            </button>
        `;

        lista.appendChild(item);
    });
}

document.getElementById("form-tarefa")
.addEventListener("submit", function(event) {
    event.preventDefault();

    const descricao = document.getElementById("descricao").value;

    adicionarTarefa(descricao);

    this.reset();
});
