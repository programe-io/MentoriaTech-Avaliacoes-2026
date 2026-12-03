
let listaTarefas = [];

function adicionarTarefa() {
    let nome = document.getElementById("nomeTarefa").value;
    let data = document.getElementById("dataTarefa").value;
    let prioridade = document.getElementById("prioridade").value;

    if (nome.trim() === "") {
        alert("Digite o nome da tarefa!");
        return;
    }

    listaTarefas.push({
        nome: nome,
        data: data,
        prioridade: prioridade,
        concluida: false
    });

    document.getElementById("nomeTarefa").value = "";
    document.getElementById("dataTarefa").value = "";

    atualizarTarefas();
}

function atualizarTarefas() {
    let area = document.getElementById("tarefas");

    area.innerHTML = "";

    let concluidas = 0;

    listaTarefas.forEach((tarefa, index) => {
        if (tarefa.concluida) {
            concluidas++;
        }

        let classe = tarefa.prioridade === "Alta"
            ? "alta"
            : tarefa.prioridade === "Média"
            ? "media"
            : "baixa";

        area.innerHTML += `
            <div class="tarefa ${tarefa.concluida ? 'concluida' : ''}">
                <div>
                    <h3>${tarefa.nome}</h3>

                    <p>Prazo: ${tarefa.data || "Não definido"}</p>

                    <p class="${classe}">
                        Prioridade: ${tarefa.prioridade}
                    </p>

                    <p>
                        ${tarefa.concluida
                            ? "Status: Concluída"
                            : "Status: Pendente"}
                    </p>
                </div>

                <div class="acoes">
                    <button class="finalizar"
                        onclick="finalizarTarefa(${index})">
                        ${tarefa.concluida
                            ? "Reabrir"
                            : "Concluir"}
                    </button>

                    <button class="excluir"
                        onclick="excluirTarefa(${index})">
                        Excluir
                    </button>
                </div>
            </div>
        `;
    });

    document.getElementById("total").innerText =
        listaTarefas.length;

    document.getElementById("concluidas").innerText =
        concluidas;

    document.getElementById("pendentes").innerText =
        listaTarefas.length - concluidas;
}

function finalizarTarefa(index) {
    listaTarefas[index].concluida =
        !listaTarefas[index].concluida;

    atualizarTarefas();
}

function excluirTarefa(index) {
    listaTarefas.splice(index, 1);

    atualizarTarefas();
}
