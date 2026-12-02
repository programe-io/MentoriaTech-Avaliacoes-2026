
let tarefas = [];
let proximoCodigo = 1;

function cadastrarTarefa(titulo, prioridade) {
    if (titulo.trim().length < 5) {
        throw new Error("Digite pelo menos cinco caracteres!");
    }

    let novaTarefa = {
        codigo: proximoCodigo++,
        titulo: titulo.trim(),
        prioridade: prioridade,
        concluida: false
    };

    tarefas.push(novaTarefa);
}

function listarTarefas() {
    const lista = document.getElementById("listaTarefas");

    lista.innerHTML = "";

    tarefas.forEach(tarefa => {
        lista.innerHTML += `
            <div class="tarefa">
                <h3>${tarefa.titulo}</h3>
                <p>Prioridade: ${tarefa.prioridade}</p>
                <p>Status: ${tarefa.concluida ? "Concluída" : "Pendente"}</p>
            </div>
        `;
    });
}

document.getElementById("formTarefa").addEventListener("submit", function(event) {
    event.preventDefault();

    const titulo = document.getElementById("titulo").value;
    const prioridade = document.getElementById("prioridade").value;

    try {
        cadastrarTarefa(titulo, prioridade);
        listarTarefas();

        this.reset();

        alert("Tarefa cadastrada com sucesso!");
    } catch (erro) {
        alert(erro.message);
    }
});
