
let tarefas = [];

function validarTarefa(descricao) {

    if (descricao.length < 5) {
        throw new Error("Descrição deve ter no mínimo cinco caracteres");
    }
}

function cadastrarTarefa(descricao) {

    validarTarefa(descricao);

    let novaTarefa = {
        "codigo": tarefas.length + 1,
        "descricao": descricao,
        "status": "Pendente"
    };

    tarefas.push(novaTarefa);
}

function listarTarefas() {

    console.log(tarefas);

}

function atualizarStatus(codigoTarefa, novoStatus) {

    const statusValidos = [
        "Pendente",
        "Em andamento",
        "Concluída"
    ];

    if (!statusValidos.includes(novoStatus)) {
        throw new Error("Status inválido");
    }

    const tarefa = tarefas.find(
        tar => tar.codigo === codigoTarefa
    );

    if (tarefa) {
        tarefa.status = novoStatus;
    } else {
        throw new Error("Tarefa não encontrada");
    }
}

// Funções para a página HTML

function cadastrarTarefa() {

    try {

        let descricao = document.getElementById("descricao").value;

        cadastrarTarefa(descricao);

        listarTarefas();

        mostrarTarefas();

        document.getElementById("descricao").value = "";

        mostrarMensagem("Tarefa cadastrada com sucesso!");

    } catch (erro) {

        mostrarMensagem(erro.message);

    }
}

function atualizarStatus() {

    try {

        let codigo = Number(
            document.getElementById("codigoTarefa").value
        );

        let status = document.getElementById("novoStatus").value;

        atualizarStatus(codigo, status);

        mostrarTarefas();

        mostrarMensagem("Status atualizado com sucesso!");

    } catch (erro) {

        mostrarMensagem(erro.message);

    }
}

function mostrarTarefas() {

    let tabela = document.getElementById("tabelaTarefas");

    tabela.innerHTML = "";

    tarefas.forEach(tarefa => {

        tabela.innerHTML += `
            <tr>
                <td>${tarefa.codigo}</td>
                <td>${tarefa.descricao}</td>
                <td>${tarefa.status}</td>
            </tr>
        `;

    });

}

function mostrarMensagem(texto) {

    document.getElementById("mensagem").textContent = texto;

}

// Cadastro inicial

cadastrarTarefa("Estudar JavaScript");
cadastrarTarefa("Fazer atividade escolar");

listarTarefas();

mostrarTarefas();
