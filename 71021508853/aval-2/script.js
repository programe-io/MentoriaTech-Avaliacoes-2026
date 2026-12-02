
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
        codigo: Date.now(),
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

        const elemento = document.createElement("div");

        elemento.className = "tarefa";

        if (tarefa.status === "Concluída") {
            elemento.classList.add("concluida");
        }

        const titulo = document.createElement("h3");
        titulo.textContent = tarefa.descricao;

        const codigo = document.createElement("p");
        codigo.textContent = "Código: " + tarefa.codigo;

        const data = document.createElement("p");
        data.textContent = "Data: " + tarefa.data;

        const prioridade = document.createElement("p");
        prioridade.textContent = "Prioridade: " + tarefa.prioridade;

        const status = document.createElement("p");
        status.textContent = "Status: " + tarefa.status;

        const acoes = document.createElement("div");
        acoes.className = "acoes";

        const btnConcluir = document.createElement("button");
        btnConcluir.textContent = "Concluir";
        btnConcluir.className = "btn-concluir";

        btnConcluir.onclick = function() {
            concluirTarefa(tarefa.codigo);
        };

        const btnEditar = document.createElement("button");
        btnEditar.textContent = "Editar";
        btnEditar.className = "btn-editar";

        btnEditar.onclick = function() {
            editarTarefa(tarefa.codigo);
        };

        const btnExcluir = document.createElement("button");
        btnExcluir.textContent = "Excluir";
        btnExcluir.className = "btn-excluir";

        btnExcluir.onclick = function() {
            excluirTarefa(tarefa.codigo);
        };

        acoes.appendChild(btnConcluir);
        acoes.appendChild(btnEditar);
        acoes.appendChild(btnExcluir);

        elemento.appendChild(titulo);
        elemento.appendChild(codigo);
        elemento.appendChild(data);
        elemento.appendChild(prioridade);
        elemento.appendChild(status);
        elemento.appendChild(acoes);

        lista.appendChild(elemento);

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

            validarTarefa(novaDescricao.trim(), tarefa.data);

            tarefa.descricao = novaDescricao.trim();

            listarTarefas();

        } catch (erro) {

            alert(erro.message);

        }
    }
}

function excluirTarefa(codigoTarefa) {

    tarefas = tarefas.filter(
        tar => tar.codigo !== codigoTarefa
    );

    listarTarefas();
}

// CADASTRAR TAREFA

document.getElementById("formTarefa").addEventListener("submit", function(event) {

    event.preventDefault();

    const descricao = document.getElementById("descricao").value.trim();

    const data = document.getElementById("data").value;

    const prioridade = document.getElementById("prioridade").value;

    try {

        cadastrarTarefa(descricao, data, prioridade);

        listarTarefas();

        document.getElementById("formTarefa").reset();

        alert("Tarefa cadastrada com sucesso!");

    } catch (erro) {

        alert(erro.message);

    }

});
