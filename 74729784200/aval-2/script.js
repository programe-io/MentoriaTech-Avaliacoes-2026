
const tarefaInput = document.getElementById("tarefaInput");
const adicionarBtn = document.getElementById("adicionarBtn");
const listaTarefas = document.getElementById("listaTarefas");
const contador = document.getElementById("contador");

let tarefas = [];

function atualizarContador() {
    contador.textContent = `Tarefas: ${tarefas.length} | Concluídas: ${tarefas.filter(t => t.concluida).length}`;
}

function adicionarTarefa() {
    const texto = tarefaInput.value.trim();

    if (texto === "") {
        alert("Digite uma tarefa!");
        return;
    }

    tarefas.push({
        id: Date.now(),
        texto: texto,
        concluida: false
    });

    tarefaInput.value = "";

    renderizarTarefas();
}

function renderizarTarefas() {
    listaTarefas.innerHTML = "";

    tarefas.forEach(tarefa => {
        const li = document.createElement("li");

        if (tarefa.concluida) {
            li.classList.add("concluida");
        }

        const span = document.createElement("span");
        span.textContent = tarefa.texto;

        const acoes = document.createElement("div");
        acoes.classList.add("acoes");

        const concluirBtn = document.createElement("button");
        concluirBtn.textContent = tarefa.concluida ? "Desfazer" : "Concluir";
        concluirBtn.classList.add("concluir");

        concluirBtn.addEventListener("click", () => {
            tarefa.concluida = !tarefa.concluida;
            renderizarTarefas();
        });

        const excluirBtn = document.createElement("button");
        excluirBtn.textContent = "Excluir";
        excluirBtn.classList.add("excluir");

        excluirBtn.addEventListener("click", () => {
            tarefas = tarefas.filter(t => t.id !== tarefa.id);
            renderizarTarefas();
        });

        acoes.appendChild(concluirBtn);
        acoes.appendChild(excluirBtn);

        li.appendChild(span);
        li.appendChild(acoes);

        listaTarefas.appendChild(li);
    });

    atualizarContador();
}

adicionarBtn.addEventListener("click", adicionarTarefa);

tarefaInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        adicionarTarefa();
    }
});

atualizarContador();
