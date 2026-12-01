JavaScript



let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];

function salvar() {
    localStorage.setItem("tarefas", JSON.stringify(tarefas));
}

function adicionarTarefa() {
    let nome = document.getElementById("tarefa").value;
    let data = document.getElementById("data").value;

    if (nome === "" || data === "") {
        alert("Preencha todos os campos!");
        return;
    }

    let novaTarefa = {
        nome: nome,
        data: data,
        concluida: false
    };

    tarefas.push(novaTarefa);

    salvar();
    mostrarTarefas();

    document.getElementById("tarefa").value = "";
    document.getElementById("data").value = "";
}

function concluirTarefa(index) {
    tarefas[index].concluida = !tarefas[index].concluida;

    salvar();
    mostrarTarefas();
}

function excluirTarefa(index) {
    tarefas.splice(index, 1);

    salvar();
    mostrarTarefas();
}

function mostrarTarefas() {
    let lista = document.getElementById("lista");

    lista.innerHTML = "";

    let concluidas = 0;

    tarefas.forEach((tarefa, index) => {

        if (tarefa.concluida) {
            concluidas++;
        }

        let item = document.createElement("li");

        let texto = document.createElement("span");

        texto.textContent = tarefa.nome + " - " + tarefa.data;

        if (tarefa.concluida) {
            texto.style.textDecoration = "line-through";
            texto.style.color = "green";
        }

        let botaoConcluir = document.createElement("button");
        botaoConcluir.textContent = tarefa.concluida
            ? "Desmarcar"
            : "Concluir";

        botaoConcluir.onclick = () => concluirTarefa(index);

        let botaoExcluir = document.createElement("button");
        botaoExcluir.textContent = "Excluir";
        botaoExcluir.style.background = "red";

        botaoExcluir.onclick = () => excluirTarefa(index);

        item.appendChild(texto);
        item.appendChild(botaoConcluir);
        item.appendChild(botaoExcluir);

        lista.appendChild(item);
    });

    document.getElementById("total").textContent = tarefas.length;

    document.getElementById("concluidas").textContent = concluidas;

    document.getElementById("pendentes").textContent =
        tarefas.length - concluidas;
}

mostrarTarefas();