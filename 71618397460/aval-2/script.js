
const formulario = document.getElementById("formTarefa");
const lista = document.getElementById("listaTarefas");

let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];

function salvar() {
    localStorage.setItem("tarefas", JSON.stringify(tarefas));
}

function mostrarTarefas() {
    lista.innerHTML = "";

    if (tarefas.length === 0) {
        lista.innerHTML =
            '<p class="vazio">Nenhuma tarefa cadastrada.</p>';
        return;
    }

    tarefas.forEach((tarefa, index) => {
        const div = document.createElement("div");

        div.className = "tarefa" +
            (tarefa.concluida ? " concluida" : "");

        const titulo = document.createElement("h3");
        titulo.textContent = tarefa.titulo;

        const atividade = document.createElement("p");
        atividade.textContent = tarefa.atividade;

        const acoes = document.createElement("div");
        acoes.className = "acoes";

        const finalizar = document.createElement("button");

        finalizar.className = "finalizar";
        finalizar.textContent = tarefa.concluida
            ? "Reabrir"
            : "Concluir";

        finalizar.onclick = () => {
            tarefas[index].concluida =
                !tarefas[index].concluida;

            salvar();
            mostrarTarefas();
        };

        const excluir = document.createElement("button");
        excluir.className = "excluir";
        excluir.textContent = "Excluir";

        excluir.onclick = () => {
            tarefas.splice(index, 1);
            salvar();
            mostrarTarefas();
        };

        acoes.append(finalizar, excluir);
        div.append(titulo, atividade, acoes);

        lista.appendChild(div);
    });
}

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const titulo = document.getElementById("titulo").value.trim();
    const atividade = document.getElementById("atividade").value.trim();

    if (!titulo || !atividade) return;

    tarefas.push({
        titulo: titulo,
        atividade: atividade,
        concluida: false
    });

    salvar();
    mostrarTarefas();
    formulario.reset();
});

mostrarTarefas();
