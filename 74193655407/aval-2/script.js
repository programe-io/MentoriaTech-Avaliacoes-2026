
let tarefas = [];

let geradorDeCodigo = 0;

function validarDadosDaTarefa(titulo, prioridade) {

    if (titulo.trim().length < 5) {
        throw new Error("O título deve ter no mínimo 5 caracteres.");
    }

    if (prioridade < 1 || prioridade > 3) {
        throw new Error("A prioridade deve estar entre 1 e 3.");
    }
}

function cadastrarTarefa(titulo, prioridade) {

    validarDadosDaTarefa(titulo, prioridade);

    const tarefa = {
        codigo: ++geradorDeCodigo,
        titulo: titulo,
        prioridade: Number(prioridade),
        status: false
    };

    tarefas.push(tarefa);

    listarTarefas();
}

function listarTarefas() {

    const lista = document.getElementById("listaTarefas");

    lista.innerHTML = "";

    if (tarefas.length === 0) {
        lista.innerHTML = "<p>Nenhuma tarefa cadastrada.</p>";
        return;
    }

    tarefas.forEach(tarefa => {

        const div = document.createElement("div");

        div.className = "tarefa";

        if (tarefa.status) {
            div.classList.add("concluida");
        }

        let nivel = "";

        if (tarefa.prioridade === 1) {
            nivel = "Alta";
        } else if (tarefa.prioridade === 2) {
            nivel = "Média";
        } else {
            nivel = "Baixa";
        }

        div.innerHTML = `
            <h3>${tarefa.titulo}</h3>

            <p>Código: ${tarefa.codigo}</p>

            <p class="prioridade-${tarefa.prioridade}">
                Prioridade: ${nivel}
            </p>

            <p>Status: ${tarefa.status ? "Concluída" : "Pendente"}</p>

            <div class="acoes">
                <button onclick="concluirTarefa(${tarefa.codigo})">
                    ${tarefa.status ? "Concluída" : "Concluir"}
                </button>

                <button onclick="alterarPrioridade(${tarefa.codigo})">
                    Alterar prioridade
                </button>
            </div>
        `;

        lista.appendChild(div);
    });
}

function buscarTarefa(codigo) {

    const tarefa = tarefas.find(
        tarefa => tarefa.codigo === codigo
    );

    if (!tarefa) {
        throw new Error("Tarefa não encontrada.");
    }

    return tarefa;
}

function concluirTarefa(codigo) {

    try {
        const tarefa = buscarTarefa(codigo);

        tarefa.status = true;

        listarTarefas();

    } catch (erro) {
        alert(erro.message);
    }
}

function alterarPrioridade(codigo) {

    try {
        const tarefa = buscarTarefa(codigo);

        const novaPrioridade = Number(
            prompt("Digite a nova prioridade:\n1 - Alta\n2 - Média\n3 - Baixa")
        );

        if (![1, 2, 3].includes(novaPrioridade)) {
            throw new Error("Digite uma prioridade válida entre 1 e 3.");
        }

        tarefa.prioridade = novaPrioridade;

        listarTarefas();

    } catch (erro) {
        alert(erro.message);
    }
}

document.getElementById("formTarefa").addEventListener("submit", function(event) {

    event.preventDefault();

    const titulo = document.getElementById("titulo").value;

    const prioridade = Number(
        document.getElementById("prioridade").value
    );

    const mensagem = document.getElementById("mensagem");

    try {

        cadastrarTarefa(titulo, prioridade);

        mensagem.style.color = "green";
        mensagem.textContent = "Tarefa cadastrada com sucesso!";

        document.getElementById("formTarefa").reset();

    } catch (erro) {

        mensagem.style.color = "red";
        mensagem.textContent = erro.message;

    }

});

listarTarefas();
