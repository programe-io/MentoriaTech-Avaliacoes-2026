
const formulario = document.getElementById("formulario");
const campoTarefa = document.getElementById("tarefa");
const lista = document.getElementById("listaTarefas");

let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];

function salvar() {
    localStorage.setItem("tarefas", JSON.stringify(tarefas));
}

function mostrarTarefas() {
    lista.innerHTML = "";

    tarefas.forEach((tarefa, index) => {
        const item = document.createElement("li");

        const texto = document.createElement("span");
        texto.textContent = tarefa.nome;

        if (tarefa.concluida) {
            texto.classList.add("concluida");
        }

        const botaoConcluir = document.createElement("button");
        botaoConcluir.textContent = tarefa.concluida
            ? "Desfazer"
            : "Concluir";

        botaoConcluir.className = "concluir";

        botaoConcluir.onclick = () => {
            tarefas[index].concluida = !tarefas[index].concluida;
            salvar();
            mostrarTarefas();
        };

        const botaoExcluir = document.createElement("button");
        botaoExcluir.textContent = "Excluir";
        botaoExcluir.className = "excluir";

        botaoExcluir.onclick = () => {
            tarefas.splice(index, 1);
            salvar();
            mostrarTarefas();
        };

        item.appendChild(texto);
        item.appendChild(botaoConcluir);
        item.appendChild(botaoExcluir);

        lista.appendChild(item);
    });

    document.getElementById("total").textContent = tarefas.length;

    document.getElementById("pendentes").textContent =
        tarefas.filter(t => !t.concluida).length;

    document.getElementById("concluidas").textContent =
        tarefas.filter(t => t.concluida).length;
}

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const nome = campoTarefa.value.trim();

    if (nome === "") {
        alert("Digite uma tarefa!");
        return;
    }

    tarefas.push({
        nome: nome,
        concluida: false
    });

    salvar();
    mostrarTarefas();

    formulario.reset();
});

mostrarTarefas();
