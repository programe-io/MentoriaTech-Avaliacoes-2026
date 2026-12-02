
let tarefas = [];

function validarTarefa(descricao, data) {

    if (descricao.length < 5) {
        throw new Error("A descrição deve ter no mínimo cinco caracteres");
    }

    if (!data) {
        throw new Error("Informe a data da tarefa");
    }
}

function cadastrarTarefa(descricao, data, prioridade) {

    validarTarefa(descricao, data);

    let novaTarefa = {
        codigo: tarefas.length + 1,
        descricao: descricao,
        data: data,
        prioridade: prioridade,
        status: "Pendente"
    };

    tarefas.push(novaTarefa);
}

function listarTarefas() {

    const lista = document.getElementById("listaTarefas");

    lista.innerHTML = "";

    tarefas.forEach(tarefa => {

        lista.innerHTML += `
            <div class="tarefa ${tarefa.status === 'Concluída' ? 'concluida' : ''}">

                <h3>${tarefa.descricao}</h3>

                <p><strong>Código:</strong> ${tarefa.codigo}</p>

                <p><strong>Data:</strong> ${tarefa.data}</p>

                <p><strong>Prioridade:</strong> ${tarefa.prioridade}</p>

                <p><strong>Status:</strong> ${tarefa.status}</p>

                <div class="acoes">

                    <button class="btn-concluir"
                    onclick="concluirTarefa(${tarefa.codigo})">
                        Concluir
                    </button>

                    <button class="btn-editar"
                    onclick="editarTarefa(${tarefa.codigo})">
                        Editar
                    </button>

                    <button class="btn-excluir"
                    onclick="excluirTarefa(${tarefa.codigo})">
                        Excluir
                    </button>

                </div>
            </div>
        `;
    });
}

function concluirTarefa(codigoTarefa) {

    const tarefa = tarefas.find(
        tar => tar.codigo === codigoTarefa
    );

    if (tarefa) {
        tarefa.status = "Concluída";
    }

    listarTarefas();
}

function editarTarefa(codigoTarefa) {

    const tarefa = tarefas.find(
        tar => tar.codigo === codigoTarefa
    );

    if (tarefa) {

        const novaDescricao = prompt("Digite a nova descrição:");

        if (novaDescricao === null) return;

        try {
            validarTarefa(novaDescricao, tarefa.data);

            tarefa.descricao = novaDescricao;

            listarTarefas();

        } catch (erro) {
            alert(erro.message);
        }
    }
}

function excluirTarefa(codigoTarefa) {

    const tarefa = tarefas.find(
        tar => tar.codigo === codigoTarefa
    );

    if (tarefa) {
        tarefas = tarefas.filter(
            tar => tar.codigo !== codigoTarefa
        );
    }

    listarTarefas();
}

document.getElementById("formTarefa").addEventListener("submit", function(event) {

    event.preventDefault();

    const descricao = document.getElementById("descricao").value;
    const data = document.getElementById("data").value;
    const prioridade = document.getElementById("prioridade").value;

    try {

        cadastrarTarefa(descricao, data, prioridade);

        listarTarefas();

        document.getElementById("formTarefa").reset();

    } catch (erro) {

        alert(erro.message);

    }
});
