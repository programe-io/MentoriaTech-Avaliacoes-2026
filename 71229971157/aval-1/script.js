
let tarefas = [];

function adicionarTarefa() {
    let campo = document.getElementById("novaTarefa");

    let texto = campo.value.trim();

    if (texto === "") {
        alert("Digite uma tarefa!");
        return;
    }

    tarefas.push({
        nome: texto,
        concluida: false
    });

    campo.value = "";

    atualizarLista();
}

function atualizarLista() {
    let lista = document.getElementById("listaTarefas");

    lista.innerHTML = "";

    tarefas.forEach((tarefa, indice) => {

        let item = document.createElement("li");

        let texto = document.createElement("span");
        texto.textContent = tarefa.nome;

        if (tarefa.concluida) {
            texto.classList.add("concluida");
        }

        let acoes = document.createElement("div");
        acoes.className = "acoes";

        let concluir = document.createElement("button");
        concluir.textContent = tarefa.concluida ? "Desfazer" : "Concluir";

        concluir.onclick = function() {
            tarefas[indice].concluida =
                !tarefas[indice].concluida;

            atualizarLista();
        };

        let excluir = document.createElement("button");
        excluir.textContent = "Excluir";
        excluir.className = "excluir";

        excluir.onclick = function() {
            tarefas.splice(indice, 1);
            atualizarLista();
        };

        acoes.appendChild(concluir);
        acoes.appendChild(excluir);

        item.appendChild(texto);
        item.appendChild(acoes);

        lista.appendChild(item);
    });

    atualizarResumo();
}

function atualizarResumo() {
    let total = tarefas.length;

    let concluidas = tarefas.filter(
        tarefa => tarefa.concluida
    ).length;

    let pendentes = total - concluidas;

    document.getElementById("total").textContent =
        "Total: " + total;

    document.getElementById("pendentes").textContent =
        "Pendentes: " + pendentes;

    document.getElementById("concluidas").textContent =
        "Concluídas: " + concluidas;
}
