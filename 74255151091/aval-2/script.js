
let tarefas = [
    { nome: "Beber água durante o dia", categoria: "Saúde", concluida: false },
    { nome: "Fazer uma caminhada", categoria: "Exercício", concluida: false },
    { nome: "Comer frutas", categoria: "Alimentação", concluida: false },
    { nome: "Estudar por 30 minutos", categoria: "Estudos", concluida: false },
    { nome: "Dormir em horário regular", categoria: "Bem-estar", concluida: false }
];

function adicionarTarefa() {
    let nome = document.getElementById("nomeTarefa").value.trim();
    let categoria = document.getElementById("categoria").value;

    if (nome === "") {
        alert("Digite uma tarefa!");
        return;
    }

    tarefas.push({
        nome: nome,
        categoria: categoria,
        concluida: false
    });

    document.getElementById("nomeTarefa").value = "";

    atualizar();
}

function concluir(index) {
    tarefas[index].concluida = !tarefas[index].concluida;
    atualizar();
}

function excluir(index) {
    tarefas.splice(index, 1);
    atualizar();
}

function atualizar() {
    let lista = document.getElementById("tarefas");

    let total = tarefas.length;

    let concluidas = tarefas.filter(
        tarefa => tarefa.concluida
    ).length;

    let pendentes = total - concluidas;

    let porcentagem = total > 0
        ? Math.round((concluidas / total) * 100)
        : 0;

    document.getElementById("total").innerText = total;
    document.getElementById("concluidas").innerText = concluidas;
    document.getElementById("pendentes").innerText = pendentes;

    document.getElementById("porcentagem").innerText =
        porcentagem + "% concluído";

    document.getElementById("barraProgresso").style.width =
        porcentagem + "%";

    lista.innerHTML = "";

    if (total === 0) {
        lista.innerHTML = '<p class="vazio">Nenhuma tarefa cadastrada.</p>';
        return;
    }

    tarefas.forEach((tarefa, index) => {
        lista.innerHTML += `
            <div class="tarefa ${tarefa.concluida ? "concluida" : ""}">

                <div class="info">
                    <h3>${tarefa.nome}</h3>
                    <p>Categoria: ${tarefa.categoria}</p>
                </div>

                <div class="acoes">
                    <button class="concluir"
                        onclick="concluir(${index})">
                        ${tarefa.concluida ? "Desfazer" : "Concluir"}
                    </button>

                    <button class="excluir"
                        onclick="excluir(${index})">
                        Excluir
                    </button>
                </div>

            </div>
        `;
    });
}

atualizar();
