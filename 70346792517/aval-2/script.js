
const form = document.getElementById("formTarefa");
const titulo = document.getElementById("titulo");
const prioridade = document.getElementById("prioridade");
const listaTarefas = document.getElementById("listaTarefas");
const erro = document.getElementById("erro");

let tarefas = [];

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const nome = titulo.value.trim();

    if (nome === "") {
        erro.textContent = "Digite o título da tarefa!";
        erro.hidden = false;
        return;
    }

    erro.hidden = true;

    const tarefa = {
        id: Date.now(),
        nome: nome,
        prioridade: prioridade.value,
        concluida: false
    };

    tarefas.push(tarefa);

    mostrarTarefas();

    form.reset();
});

function mostrarTarefas() {
    listaTarefas.innerHTML = "";

    tarefas.sort((a, b) => a.prioridade - b.prioridade);

    tarefas.forEach(function(tarefa) {
        const div = document.createElement("div");
        div.className = "tarefa";

        const texto = document.createElement("p");

        if (tarefa.concluida) {
            texto.classList.add("concluida");
        }

        texto.textContent = tarefa.nome;

        const nivel = document.createElement("p");

        const prioridades = {
            1: "Alta prioridade",
            2: "Média prioridade",
            3: "Baixa prioridade"
        };

        nivel.textContent = prioridades[tarefa.prioridade];

        const concluir = document.createElement("button");
        concluir.textContent = tarefa.concluida
            ? "Desmarcar"
            : "Concluir tarefa";

        concluir.addEventListener("click", function() {
            tarefa.concluida = !tarefa.concluida;
            mostrarTarefas();
        });

        const excluir = document.createElement("button");
        excluir.textContent = "Excluir tarefa";

        excluir.addEventListener("click", function() {
            tarefas = tarefas.filter(t => t.id !== tarefa.id);
            mostrarTarefas();
        });

        div.appendChild(texto);
        div.appendChild(nivel);
        div.appendChild(concluir);
        div.appendChild(excluir);

        listaTarefas.appendChild(div);
    });
}
