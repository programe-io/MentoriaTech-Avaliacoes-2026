const tarefas = [];
let proximoCodigo = 0;

// VALIDAÇÃO DOS DADOS
function validarDadosDaTarefa(titulo, prioridade) {

    if (titulo.trim().length < 5) {
        throw new Error("O título deve ter no mínimo 5 caracteres.");
    }

    if (!Number.isInteger(Number(prioridade)) ||
        prioridade < 1 || prioridade > 3) {
        throw new Error("A prioridade deve estar entre 1 e 3.");
    }
}

// CADASTRAR TAREFA
function cadastrarTarefa(titulo, prioridade) {

    validarDadosDaTarefa(titulo, prioridade);

    proximoCodigo++;

    const tarefa = {
        codigo: proximoCodigo,
        titulo: titulo.trim(),
        prioridade: Number(prioridade),
        status: true
    };

    tarefas.push(tarefa);

    return tarefa;
}

// LISTAR TAREFAS
function listarTarefas() {
    return tarefas;
}

// BUSCAR TAREFA COM FIND
function buscarTarefa(codigo) {

    const tarefa = tarefas.find(
        item => item.codigo === Number(codigo)
    );

    if (!tarefa) {
        throw new Error("Tarefa não encontrada.");
    }

    return tarefa;
}

// CONCLUIR TAREFA
function concluirTarefa(codigo) {

    const tarefa = buscarTarefa(codigo);

    if (tarefa.status === false) {
        throw new Error("Esta tarefa já foi concluída.");
    }

    tarefa.status = false;

    return tarefa;
}

// ALTERAR PRIORIDADE
function alterarPrioridade(codigo, novaPrioridade) {

    const tarefa = buscarTarefa(codigo);

    validarDadosDaTarefa(
        tarefa.titulo,
        Number(novaPrioridade)
    );

    tarefa.prioridade = Number(novaPrioridade);

    return tarefa;
}

// EXIBIR MENSAGEM
function mostrarMensagem(texto, erro = true) {

    const mensagem = document.getElementById("mensagem");

    mensagem.textContent = texto;
    mensagem.style.color = erro ? "red" : "green";
}

// MOSTRAR TAREFAS NA TELA
function exibirTarefas() {

    const lista = document.getElementById("listaTarefas");
    const filtro = document.getElementById("filtro").value;

    lista.innerHTML = "";

    let tarefasExibidas = listarTarefas();

    if (filtro === "pendentes") {
        tarefasExibidas = tarefasExibidas.filter(
            tarefa => tarefa.status === true
        );
    }

    if (filtro === "concluidas") {
        tarefasExibidas = tarefasExibidas.filter(
            tarefa => tarefa.status === false
        );
    }

    if (tarefasExibidas.length === 0) {
        lista.textContent = "Nenhuma tarefa cadastrada.";
        return;
    }

    tarefasExibidas.forEach(tarefa => {

        const div = document.createElement("div");

        div.className = "tarefa";

        if (!tarefa.status) {
            div.classList.add("concluida");
        }

        const titulo = document.createElement("h3");
        titulo.textContent = tarefa.titulo;

        const codigo = document.createElement("p");
        codigo.textContent = "Código: " + tarefa.codigo;

        const prioridade = document.createElement("p");
        prioridade.textContent = "Prioridade: " + tarefa.prioridade;

        const status = document.createElement("p");
        status.textContent = tarefa.status
            ? "Status: Em andamento"
            : "Status: Concluída";

        const acoes = document.createElement("div");
        acoes.className = "acoes";

        if (tarefa.status) {
            const botaoConcluir = document.createElement("button");

            botaoConcluir.textContent = "Concluir";
            botaoConcluir.className = "botao-concluir";

            botaoConcluir.onclick = function () {
                try {
                    concluirTarefa(tarefa.codigo);
                    mostrarMensagem("Tarefa concluída!", false);
                    exibirTarefas();
                } catch (erro) {
                    mostrarMensagem(erro.message);
                }
            };

            acoes.appendChild(botaoConcluir);
        }

        const botaoPrioridade = document.createElement("button");

        botaoPrioridade.textContent = "Alterar prioridade";
        botaoPrioridade.className = "botao-prioridade";

        botaoPrioridade.onclick = function () {

            const novaPrioridade = prompt(
                "Digite a nova prioridade (1, 2 ou 3):"
            );

            if (novaPrioridade === null) return;

            try {
                alterarPrioridade(tarefa.codigo, Number(novaPrioridade));
                mostrarMensagem("Prioridade alterada!", false);
                exibirTarefas();
            } catch (erro) {
                mostrarMensagem(erro.message);
            }
        };

        acoes.appendChild(botaoPrioridade);

        div.appendChild(titulo);
        div.appendChild(codigo);
        div.appendChild(prioridade);
        div.appendChild(status);
        div.appendChild(acoes);

        lista.appendChild(div);
    });
}

// EVENTO DE CADASTRO
document.getElementById("formTarefa").addEventListener(
    "submit",
    function(evento) {

        evento.preventDefault();

        const titulo = document.getElementById("titulo").value;
        const prioridade = Number(
            document.getElementById("prioridade").value
        );

        try {
            cadastrarTarefa(titulo, prioridade);

            mostrarMensagem("Tarefa cadastrada com sucesso!", false);

            document.getElementById("formTarefa").reset();

            exibirTarefas();

        } catch (erro) {
            mostrarMensagem(erro.message);
        }
    }
);

// EVENTO DO FILTRO
document.getElementById("filtro").addEventListener(
    "change",
    exibirTarefas
);

// INICIALIZAR
exibirTarefas();