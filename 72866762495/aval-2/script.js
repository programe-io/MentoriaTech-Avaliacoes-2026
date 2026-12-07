// ==========================================
// SISTEMA DE GERENCIAMENTO DE TAREFAS
// ==========================================

// Array que armazena as tarefas
const CHAVE_TAREFAS = "sistemaGerenciamentoTarefas";

let tarefas = JSON.parse(
    localStorage.getItem(CHAVE_TAREFAS) || "[]"
);

// Elementos HTML
const form = document.getElementById("formTarefa");
const lista = document.getElementById("listaTarefas");
const busca = document.getElementById("busca");
const mensagem = document.getElementById("mensagem");

// Salvar tarefas no navegador
function salvarTarefas() {

    localStorage.setItem(
        CHAVE_TAREFAS,
        JSON.stringify(tarefas)
    );

}

// Mostrar mensagem
function mostrarMensagem(texto, erro = false) {

    mensagem.textContent = texto;

    mensagem.style.color = erro ? "#d94343" : "#087e68";

}

// ==========================================
// 1. CADASTRAR UMA NOVA TAREFA
// ==========================================

form.addEventListener("submit", function(evento) {

    evento.preventDefault();

    let codigo = document.getElementById("codigo").value.trim();

    let titulo = document.getElementById("titulo").value.trim();

    let prioridade = Number(
        document.getElementById("prioridade").value
    );

    // Validar título
    if (titulo.length < 5) {

        mostrarMensagem(
            "O título precisa ter no mínimo 5 caracteres!",
            true
        );

        return;
    }

    // Validar prioridade
    if (![1, 2, 3].includes(prioridade)) {

        mostrarMensagem(
            "A prioridade deve ser 1, 2 ou 3!",
            true
        );

        return;
    }

    // Verificar código duplicado
    let existe = tarefas.some(
        tarefa => tarefa.codigo.toLowerCase() === codigo.toLowerCase()
    );

    if (existe) {

        mostrarMensagem(
            "Esse código já está cadastrado!",
            true
        );

        return;
    }

    // Criar objeto da tarefa
    let tarefa = {

        codigo: codigo,
        titulo: titulo,
        prioridade: prioridade,
        concluida: false

    };

    // Adicionar tarefa ao array
    tarefas.push(tarefa);

    salvarTarefas();

    atualizarTela();

    form.reset();

    mostrarMensagem("Tarefa cadastrada com sucesso!");

});

// ==========================================
// 2. LISTAR AS TAREFAS CADASTRADAS
// ==========================================

function listarTarefas() {

    let termo = busca.value.toLowerCase();

    let encontradas = tarefas.filter(tarefa =>
        tarefa.codigo.toLowerCase().includes(termo) ||
        tarefa.titulo.toLowerCase().includes(termo)
    );

    lista.innerHTML = "";

    if (encontradas.length === 0) {

        let linha = document.createElement("tr");

        let coluna = document.createElement("td");

        coluna.colSpan = 5;

        coluna.textContent = tarefas.length > 0
            ? "Nenhuma tarefa encontrada."
            : "Nenhuma tarefa cadastrada.";

        linha.appendChild(coluna);

        lista.appendChild(linha);

        return;
    }

    encontradas.forEach(function(tarefa) {

        let linha = document.createElement("tr");

        // Código
        let codigo = document.createElement("td");
        codigo.textContent = tarefa.codigo;

        // Título
        let titulo = document.createElement("td");
        titulo.textContent = tarefa.titulo;

        // Prioridade
        let prioridade = document.createElement("td");

        if (tarefa.prioridade === 1) {

            prioridade.textContent = "1 - Alta";
            prioridade.className = "prioridade-alta";

        } else if (tarefa.prioridade === 2) {

            prioridade.textContent = "2 - Média";
            prioridade.className = "prioridade-media";

        } else {

            prioridade.textContent = "3 - Baixa";
            prioridade.className = "prioridade-baixa";

        }

        // Status
        let status = document.createElement("td");

        if (tarefa.concluida) {

            status.textContent = "Concluída";
            status.className = "status-concluida";

        } else {

            status.textContent = "Pendente";
            status.className = "status-pendente";

        }

        // Ações
        let acoes = document.createElement("td");

        // Botão concluir
        let botaoConcluir = document.createElement("button");

        botaoConcluir.textContent = tarefa.concluida
            ? "Concluída"
            : "Concluir";

        botaoConcluir.className = "concluir";
        botaoConcluir.disabled = tarefa.concluida;

        botaoConcluir.addEventListener("click", function() {
            concluirTarefa(tarefa.codigo);
        });

        // Botão alterar prioridade
        let botaoAlterar = document.createElement("button");

        botaoAlterar.textContent = "Alterar prioridade";
        botaoAlterar.className = "alterar";

        botaoAlterar.addEventListener("click", function() {
            alterarPrioridade(tarefa.codigo);
        });

        // Botão excluir
        let botaoExcluir = document.createElement("button");

        botaoExcluir.textContent = "Excluir";
        botaoExcluir.className = "excluir";

        botaoExcluir.addEventListener("click", function() {
            excluirTarefa(tarefa.codigo);
        });

        acoes.append(
            botaoConcluir,
            botaoAlterar,
            botaoExcluir
        );

        linha.append(
            codigo,
            titulo,
            prioridade,
            status,
            acoes
        );

        lista.appendChild(linha);

    });

}

// ==========================================
// 3. MARCAR UMA TAREFA COMO CONCLUÍDA
// ==========================================

function concluirTarefa(codigo) {

    let tarefa = tarefas.find(
        item => item.codigo === codigo
    );

    if (!tarefa) {
        return;
    }

    tarefa.concluida = true;

    salvarTarefas();

    atualizarTela();

    mostrarMensagem("Tarefa concluída com sucesso!");

}

// ==========================================
// 4. ALTERAR A PRIORIDADE DE UMA TAREFA
// ==========================================

function alterarPrioridade(codigo) {

    let tarefa = tarefas.find(
        item => item.codigo === codigo
    );

    if (!tarefa) {
        return;
    }

    let novaPrioridade = prompt(
        "Digite a nova prioridade:\n\n" +
        "1 - Alta\n" +
        "2 - Média\n" +
        "3 - Baixa"
    );

    if (novaPrioridade === null) {
        return;
    }

    novaPrioridade = Number(novaPrioridade);

    // Verificar se a prioridade é válida
    if (![1, 2, 3].includes(novaPrioridade)) {

        mostrarMensagem(
            "Prioridade inválida! Escolha 1, 2 ou 3.",
            true
        );

        return;
    }

    tarefa.prioridade = novaPrioridade;

    salvarTarefas();

    atualizarTela();

    mostrarMensagem("Prioridade alterada com sucesso!");

}

// ==========================================
// EXCLUIR UMA TAREFA
// ==========================================

function excluirTarefa(codigo) {

    let confirmar = confirm(
        "Deseja realmente excluir esta tarefa?"
    );

    if (!confirmar) {
        return;
    }

    tarefas = tarefas.filter(
        tarefa => tarefa.codigo !== codigo
    );

    salvarTarefas();

    atualizarTela();

    mostrarMensagem("Tarefa excluída com sucesso!");

}

// ==========================================
// ATUALIZAR RESUMO DAS TAREFAS
// ==========================================

function atualizarResumo() {

    let total = tarefas.length;

    let concluidas = tarefas.filter(
        tarefa => tarefa.concluida
    ).length;

    let pendentes = total - concluidas;

    document.getElementById("totalTarefas").textContent =
        total;

    document.getElementById("tarefasPendentes").textContent =
        pendentes;

    document.getElementById("tarefasConcluidas").textContent =
        concluidas;

}

// ==========================================
// ATUALIZAR A TELA
// ==========================================

function atualizarTela() {

    listarTarefas();

    atualizarResumo();

}

// ==========================================
// BUSCAR TAREFAS
// ==========================================

busca.addEventListener("input", listarTarefas);

// Iniciar o sistema
atualizarTela();