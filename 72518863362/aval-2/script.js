
let tarefasConcluidas = 0;

function adicionarTarefa() {
    const campo = document.getElementById("tarefa");
    const data = document.getElementById("data");
    const lista = document.getElementById("lista");

    if (campo.value.trim() === "") {
        alert("Digite uma tarefa!");
        return;
    }

    const item = document.createElement("li");

    const texto = document.createElement("span");
    texto.textContent = campo.value + (data.value ? " - " + data.value : "");

    texto.onclick = function() {
        item.classList.toggle("concluida");
        atualizarContador();
    };

    const excluir = document.createElement("button");
    excluir.textContent = "Excluir";
    excluir.className = "excluir";

    excluir.onclick = function() {
        if (item.classList.contains("concluida")) {
            tarefasConcluidas--;
        }

        item.remove();
        atualizarContador();
    };

    item.appendChild(texto);
    item.appendChild(excluir);
    lista.appendChild(item);

    campo.value = "";
    data.value = "";
}

function atualizarContador() {
    const concluidas = document.querySelectorAll("li.concluida").length;
    tarefasConcluidas = concluidas;

    document.getElementById("contador").textContent =
        "Tarefas concluídas: " + tarefasConcluidas;
}
