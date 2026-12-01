
let tarefas = JSON.parse(
    localStorage.getItem("tarefas")
) || [];

// Salvar tarefas no navegador
function salvar() {
    localStorage.setItem(
        "tarefas",
        JSON.stringify(tarefas)
    );
}

// Adicionar tarefa
function adicionar() {
    const campo = document.getElementById("tarefa");
    const texto = campo.value.trim();

    if (texto === "") {
        alert("Digite uma tarefa!");
        return;
    }

    tarefas.push({
        texto: texto,
        concluida: false
    });

    campo.value = "";

    salvar();
    mostrar();
}

// Concluir tarefa
function concluir(index) {
    tarefas[index].concluida =
        !tarefas[index].concluida;

    salvar();
    mostrar();
}

// Excluir tarefa
function excluir(index) {
    tarefas.splice(index, 1);

    salvar();
    mostrar();
}

// Mostrar tarefas na tela
function mostrar() {
    const lista = document.getElementById("lista");

    lista.innerHTML = "";

    tarefas.forEach((tarefa, index) => {
        const item = document.createElement("li");

        if (tarefa.concluida) {
            item.classList.add("concluida");
        }

        const texto = document.createElement("span");
        texto.textContent = tarefa.texto;

        const acoes = document.createElement("div");
        acoes.className = "acoes";

        const concluirBtn = document.createElement("button");
        concluirBtn.textContent =
            tarefa.concluida ? "↩" : "✓";

        concluirBtn.onclick = () => concluir(index);

        const excluirBtn = document.createElement("button");
        excluirBtn.textContent = "🗑";
        excluirBtn.className = "excluir";

        excluirBtn.onclick = () => excluir(index);

        acoes.append(concluirBtn, excluirBtn);

        item.append(texto, acoes);

        lista.appendChild(item);
    });

    // Atualizar contador
    const pendentes = tarefas.filter(
        tarefa => !tarefa.concluida
    ).length;

    document.getElementById("contador").textContent =
        pendentes + " tarefas pendentes";
}

// Adicionar tarefa apertando Enter
document.getElementById("tarefa")
    .addEventListener("keydown", function(event) {
        if (event.key === "Enter") {
            adicionar();
        }
    });

// Carregar tarefas ao abrir a página
mostrar();
