
const formulario = document.getElementById("formulario");
const campoTarefa = document.getElementById("tarefa");
const listaTarefas = document.getElementById("tarefas");
const contador = document.getElementById("contador");

let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];

function salvarTarefas() {
    localStorage.setItem("tarefas", JSON.stringify(tarefas));
}

function mostrarTarefas() {
    listaTarefas.innerHTML = "";

    tarefas.forEach(function(tarefa, indice) {
        const div = document.createElement("div");

        div.className = "tarefa";

        if (tarefa.concluida) {
            div.classList.add("concluida");
        }

        const texto = document.createElement("span");
        texto.textContent = tarefa.nome;

        const acoes = document.createElement("div");
        acoes.className = "acoes";

        const concluir = document.createElement("button");
        concluir.className = "concluir";
        concluir.textContent = tarefa.concluida
            ? "Desfazer"
            : "Concluir";

        concluir.addEventListener("click", function() {
            tarefas[indice].concluida =
                !tarefas[indice].concluida;

            salvarTarefas();
            mostrarTarefas();
        });

        const excluir = document.createElement("button");
        excluir.className = "excluir";
        excluir.textContent = "Excluir";

        excluir.addEventListener("click", function() {
            tarefas.splice(indice, 1);

            salvarTarefas();
            mostrarTarefas();
        });

        acoes.appendChild(concluir);
        acoes.appendChild(excluir);

        div.appendChild(texto);
        div.appendChild(acoes);

        listaTarefas.appendChild(div);
    });

    contador.textContent =
        tarefas.length + " tarefas cadastradas";
}

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const nome = campoTarefa.value.trim();

    if (nome === "") {
        return;
    }

    tarefas.push({
        nome: nome,
        concluida: false
    });

    salvarTarefas();
    mostrarTarefas();

    formulario.reset();
});

mostrarTarefas();
