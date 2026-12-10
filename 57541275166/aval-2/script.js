// ==========================================
// PROJETO GERENCIADOR DE TAREFAS
// MENTORIA TECH
// ==========================================

// 1. ARMAZENAMENTO DAS TAREFAS

let tarefas = [];
let proximoCodigo = 0;

// 2. ELEMENTOS HTML

const formulario = document.getElementById("formTarefa");
const campoTitulo = document.getElementById("titulo");
const campoPrioridade = document.getElementById("prioridade");
const listaTarefas = document.getElementById("listaTarefas");
const mensagem = document.getElementById("mensagem");

// ==========================================
// 3. FUNÇÃO PARA VALIDAR OS DADOS
// ==========================================

function validarDadosDaTarefa(titulo, prioridade) {

    if (titulo.trim().length < 5) {
        throw new Error("O título deve possuir no mínimo 5 caracteres.");
    }

    if (
        prioridade < 1 ||
        prioridade > 3 ||
        !Number.isInteger(prioridade)
    ) {
        throw new Error("A prioridade deve estar entre 1 e 3.");
    }
}

// ==========================================
// 4. FUNÇÃO PARA BUSCAR UMA TAREFA
// ==========================================

function buscarTarefa(codigo) {

    const tarefa = tarefas.find(
        tarefa => tarefa.codigo === codigo
    );

    if (!tarefa) {
        throw new Error("Tarefa não encontrada!");
    }

    return tarefa;
}

// ==========================================
// 5. FUNÇÃO PARA CADASTRAR TAREFA
// ==========================================

function cadastrarTarefa(titulo, prioridade) {

    validarDadosDaTarefa(titulo, prioridade);

    proximoCodigo++;

    const novaTarefa = {
        codigo: proximoCodigo,
        titulo: titulo.trim(),
        prioridade: prioridade,
        status: true
    };

    tarefas.push(novaTarefa);

    return novaTarefa;
}

// ==========================================
// 6. FUNÇÃO PARA LISTAR TAREFAS
// ==========================================

function listarTarefas() {
    return tarefas;
}

// ==========================================
// 7. FUNÇÃO PARA CONCLUIR UMA TAREFA
// ==========================================

function concluirTarefa(codigo) {

    const tarefa = buscarTarefa(codigo);

    if (tarefa.status === false) {
        throw new Error("Esta tarefa já foi concluída!");
    }

    tarefa.status = false;

    return tarefa;
}

// ==========================================
// 8. FUNÇÃO PARA ALTERAR A PRIORIDADE
// ==========================================

function alterarPrioridade(codigo, novaPrioridade) {

    const tarefa = buscarTarefa(codigo);

    validarDadosDaTarefa(
        tarefa.titulo,
        novaPrioridade
    );

    tarefa.prioridade = novaPrioridade;

    return tarefa;
}

// ==========================================
// 9. FUNÇÃO PARA EXCLUIR UMA TAREFA
// ==========================================

function excluirTarefa(codigo) {

    const tarefa = buscarTarefa(codigo);

    tarefas = tarefas.filter(
        tarefa => tarefa.codigo !== codigo
    );

    return tarefa;
}

// ==========================================
// 10. FUNÇÃO PARA EXIBIR MENSAGENS
// ==========================================

function mostrarMensagem(texto, erro = false) {

    mensagem.textContent = texto;

    mensagem.style.color = erro
        ? "#c0392b"
        : "#218838";
}

// ==========================================
// 11. FUNÇÃO PARA EXIBIR AS TAREFAS NA TELA
// ==========================================

function exibirTarefas() {

    listaTarefas.innerHTML = "";

    const lista = listarTarefas();

    if (lista.length === 0) {

        const aviso = document.createElement("p");
        aviso.textContent = "Nenhuma tarefa cadastrada.";

        listaTarefas.appendChild(aviso);
        return;
    }

    lista.forEach(tarefa => {

        const cartao = document.createElement("div");

        cartao.style.backgroundColor = "#f7f9fc";
        cartao.style.border = "1px solid #ddd";
        cartao.style.borderRadius = "8px";
        cartao.style.padding = "18px";

        const titulo = document.createElement("h3");
        titulo.textContent = tarefa.titulo;

        const codigo = document.createElement("p");
        codigo.textContent = "Código: " + tarefa.codigo;

        const prioridade = document.createElement("p");

        const nomesPrioridade = {
            1: "Alta",
            2: "Média",
            3: "Baixa"
        };

        prioridade.textContent =
            "Prioridade: " + nomesPrioridade[tarefa.prioridade];

        const status = document.createElement("p");

        status.textContent = tarefa.status
            ? "Status: Em andamento"
            : "Status: Concluída";

        status.style.color = tarefa.status
            ? "#d68910"
            : "#218838";

        cartao.appendChild(titulo);
        cartao.appendChild(codigo);
        cartao.appendChild(prioridade);
        cartao.appendChild(status);

        // BOTÃO PARA CONCLUIR

        if (tarefa.status) {

            const botaoConcluir = document.createElement("button");

            botaoConcluir.type = "button";
            botaoConcluir.textContent = "Concluir tarefa";
            botaoConcluir.dataset.action = "concluir";
            botaoConcluir.dataset.codigo = tarefa.codigo;
            botaoConcluir.style.marginRight = "8px";
            botaoConcluir.style.marginTop = "10px";

            cartao.appendChild(botaoConcluir);
        }

        // BOTÃO PARA ALTERAR PRIORIDADE

        const botaoPrioridade = document.createElement("button");

        botaoPrioridade.type = "button";
        botaoPrioridade.textContent = "Alterar prioridade";
        botaoPrioridade.dataset.action = "prioridade";
        botaoPrioridade.dataset.codigo = tarefa.codigo;
        botaoPrioridade.style.marginTop = "10px";

        cartao.appendChild(botaoPrioridade);

        // BOTÃO PARA EXCLUIR

        const botaoExcluir = document.createElement("button");

        botaoExcluir.type = "button";
        botaoExcluir.textContent = "Excluir tarefa";
        botaoExcluir.dataset.action = "excluir";
        botaoExcluir.dataset.codigo = tarefa.codigo;
        botaoExcluir.style.marginLeft = "8px";
        botaoExcluir.style.marginTop = "10px";

        cartao.appendChild(botaoExcluir);

        listaTarefas.appendChild(cartao);
    });
}

// ==========================================
// 12. EVENTO DE CADASTRO
// ==========================================

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    try {

        const titulo = campoTitulo.value;
        const prioridade = Number(campoPrioridade.value);

        cadastrarTarefa(titulo, prioridade);

        mostrarMensagem("Tarefa cadastrada com sucesso!");

        formulario.reset();

        exibirTarefas();

    } catch (erro) {

        mostrarMensagem(erro.message, true);

    }

});

// ==========================================
// 13. EVENTOS DOS BOTÕES
// ==========================================

listaTarefas.addEventListener("click", function(event) {

    const botao = event.target.closest("button");

    if (!botao) return;

    const codigo = Number(botao.dataset.codigo);

    try {

        // CONCLUIR TAREFA

        if (botao.dataset.action === "concluir") {

            concluirTarefa(codigo);

            mostrarMensagem("Tarefa concluída com sucesso!");

        }

        // ALTERAR PRIORIDADE

        else if (botao.dataset.action === "prioridade") {

            const resposta = prompt(
                "Digite a nova prioridade (1, 2 ou 3):"
            );

            if (resposta === null) return;

            const novaPrioridade = Number(resposta);

            alterarPrioridade(codigo, novaPrioridade);

            mostrarMensagem("Prioridade alterada com sucesso!");

        }

        // EXCLUIR TAREFA

        else if (botao.dataset.action === "excluir") {

            const confirmar = confirm(
                "Deseja excluir esta tarefa?"
            );

            if (confirmar) {

                excluirTarefa(codigo);

                mostrarMensagem("Tarefa excluída com sucesso!");

            }

        }

        exibirTarefas();

    } catch (erro) {

        mostrarMensagem(erro.message, true);

    }

});

// ==========================================
// 14. INICIALIZAÇÃO DO SISTEMA
// ==========================================

exibirTarefas();

console.log("Gerenciador de Tarefas carregado com sucesso!");