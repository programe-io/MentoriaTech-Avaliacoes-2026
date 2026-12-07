
const form = document.getElementById("formTarefa");
const campo = document.getElementById("nomeTarefa");
const lista = document.getElementById("listaTarefas");

let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];

function salvarTarefas() {
    localStorage.setItem("tarefas", JSON.stringify(tarefas));
}

function atualizarTela() {
    lista.innerHTML = "";

    tarefas.forEach((tarefa, indice) => {
        const item = document.createElement("li");

        const texto = document.createElement("span");
        texto.textContent = tarefa.nome;

        if (tarefa.concluida) {
            texto.classList.add("tarefa-concluida");
        }

        const acoes = document.createElement("div");
        acoes.classList.add("acoes");

        const botaoConcluir = document.createElement("button");
        botaoConcluir.textContent = tarefa.concluida
            ? "Desfazer"
            : "Concluir";
        botaoConcluir.classList.add("concluir");

        botaoConcluir.addEventListener("click", () => {
            tarefas[indice].concluida =
                !tarefas[indice].concluida;

            salvarTarefas();
            atualizarTela();
        });

        const botaoExcluir = document.createElement("button");
        botaoExcluir.textContent = "Excluir";
        botaoExcluir.classList.add("excluir");

        botaoExcluir.addEventListener("click", () => {
            tarefas.splice(indice, 1);

            salvarTarefas();
            atualizarTela();
        });

        acoes.append(botaoConcluir, botaoExcluir);
        item.append(texto, acoes);
        lista.appendChild(item);
    });

    const concluidas = tarefas.filter(
        tarefa => tarefa.concluida
    ).length;

    document.getElementById("total").textContent =
        tarefas.length;

    document.getElementById("concluidas").textContent =
        concluidas;

    document.getElementById("pendentes").textContent =
        tarefas.length - concluidas;
}

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const nome = campo.value.trim();

    if (nome === "") {
        alert("Digite uma tarefa!");
        return;
    }

    tarefas.push({
        nome: nome,
        concluida: false
    });

    salvarTarefas();
    atualizarTela();

    form.reset();
    campo.focus();
});

atualizarTela();
