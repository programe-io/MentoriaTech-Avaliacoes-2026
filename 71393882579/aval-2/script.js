
let tarefas = [];
let proximoCodigo = 1;

function validarTarefa(descricao) {

    if (descricao.trim().length < 3) {
        throw new Error(
            "A tarefa deve ter pelo menos 3 caracteres!"
        );
    }
}

function cadastrarTarefa() {

    const descricao =
        document.getElementById("descricao").value;

    const prioridade =
        document.getElementById("prioridade").value;

    const data =
        document.getElementById("data").value;

    try {

        validarTarefa(descricao);

        const novaTarefa = {
            codigo: proximoCodigo++,
            descricao: descricao.trim(),
            prioridade: prioridade,
            data: data,
            concluida: false
        };

        tarefas.push(novaTarefa);

        document.getElementById("descricao").value = "";
        document.getElementById("data").value = "";

        listarTarefas();

    } catch (erro) {

        alert(erro.message);

    }
}

function listarTarefas() {

    const lista =
        document.getElementById("listaTarefas");

    lista.innerHTML = "";

    if (tarefas.length === 0) {
        lista.innerHTML =
            '<p class="vazio">Nenhuma tarefa cadastrada.</p>';
    }

    tarefas.forEach(tarefa => {

        const item = document.createElement("div");

        item.className = tarefa.concluida
            ? "tarefa concluida"
            : "tarefa";

        item.innerHTML = `
            <div>
                <h3>${tarefa.descricao}</h3>
                <p>Prioridade: ${tarefa.prioridade}</p>
                <p>Data: ${tarefa.data || "Não definida"}</p>
            </div>

            <div class="acoes">
                <button onclick="concluirTarefa(${tarefa.codigo})">
                    ${tarefa.concluida ? "↩️" : "✔️"}
                </button>

                <button class="excluir"
                    onclick="excluirTarefa(${tarefa.codigo})">
                    🗑️
                </button>
            </div>
        `;

        lista.appendChild(item);

    });

    atualizarResumo();
}

function concluirTarefa(codigo) {

    const tarefa = tarefas.find(
        item => item.codigo === codigo
    );

    if (tarefa) {
        tarefa.concluida = !tarefa.concluida;
    }

    listarTarefas();
}

function excluirTarefa(codigo) {

    tarefas = tarefas.filter(
        item => item.codigo !== codigo
    );

    listarTarefas();
}

function atualizarResumo() {

    const total = tarefas.length;

    const concluidas = tarefas.filter(
        tarefa => tarefa.concluida
    ).length;

    const pendentes = total - concluidas;

    document.getElementById("total").textContent = total;

    document.getElementById("pendentes").textContent =
        pendentes;

    document.getElementById("concluidas").textContent =
        concluidas;
}

listarTarefas();
