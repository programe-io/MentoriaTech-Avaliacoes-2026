
// ========================================
// SISTEMA DE GERENCIAMENTO DE TAREFAS
// ========================================

// ARRAY DE TAREFAS

let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];

let filtroAtual = "todas";


// ========================================
// CAPTURAR ELEMENTOS HTML
// ========================================

const formTarefa = document.getElementById("formTarefa");

const codigo = document.getElementById("codigo");
const titulo = document.getElementById("titulo");
const prioridade = document.getElementById("prioridade");

const listaTarefas = document.getElementById("listaTarefas");

const pesquisa = document.getElementById("pesquisa");


// ========================================
// SALVAR TAREFAS NO NAVEGADOR
// ========================================

function salvarTarefas() {

    localStorage.setItem(
        "tarefas",
        JSON.stringify(tarefas)
    );

}


// ========================================
// CADASTRAR NOVA TAREFA
// ========================================

formTarefa.addEventListener("submit", function(event) {

    event.preventDefault();

    // Receber dados
    const codigoTarefa = codigo.value.trim();

    const tituloTarefa = titulo.value.trim();

    const prioridadeTarefa = Number(prioridade.value);


    // VALIDAR CÓDIGO

    if (codigoTarefa === "") {

        alert("Informe o código da tarefa!");

        codigo.focus();

        return;
    }


    // VALIDAR TÍTULO

    if (tituloTarefa.length < 5) {

        alert("O título deve possuir no mínimo 5 caracteres!");

        titulo.focus();

        return;
    }


    // VALIDAR PRIORIDADE

    if (
        !Number.isInteger(prioridadeTarefa) ||
        prioridadeTarefa < 1 ||
        prioridadeTarefa > 3
    ) {

        alert("A prioridade deve ser um número entre 1 e 3!");

        prioridade.focus();

        return;
    }


    // VERIFICAR CÓDIGO DUPLICADO

    const codigoExiste = tarefas.some(tarefa =>
        tarefa.codigo.toLowerCase() === codigoTarefa.toLowerCase()
    );

    if (codigoExiste) {

        alert("Já existe uma tarefa com esse código!");

        codigo.focus();

        return;
    }


    // CRIAR OBJETO DA TAREFA

    const novaTarefa = {

        codigo: codigoTarefa,

        titulo: tituloTarefa,

        prioridade: prioridadeTarefa,

        concluida: false

    };


    // ADICIONAR TAREFA AO ARRAY

    tarefas.push(novaTarefa);


    // SALVAR E ATUALIZAR

    salvarTarefas();

    atualizarSistema();


    // LIMPAR FORMULÁRIO

    formTarefa.reset();

    alert("Tarefa cadastrada com sucesso!");

});


// ========================================
// IDENTIFICAR NOME DA PRIORIDADE
// ========================================

function obterPrioridade(numero) {

    if (numero === 1) {
        return {
            nome: "1 - Alta",
            classe: "high"
        };
    }

    if (numero === 2) {
        return {
            nome: "2 - Média",
            classe: "medium"
        };
    }

    return {
        nome: "3 - Baixa",
        classe: "low"
    };

}


// ========================================
// LISTAR TAREFAS
// ========================================

function listarTarefas() {

    listaTarefas.innerHTML = "";

    const termo = pesquisa.value.trim().toLowerCase();


    // APLICAR PESQUISA E FILTROS

    const tarefasFiltradas = tarefas.filter(tarefa => {

        const correspondePesquisa =
            tarefa.codigo.toLowerCase().includes(termo) ||
            tarefa.titulo.toLowerCase().includes(termo);

        const correspondeFiltro =
            filtroAtual === "todas" ||
            (filtroAtual === "pendentes" && !tarefa.concluida) ||
            (filtroAtual === "concluidas" && tarefa.concluida);

        return correspondePesquisa && correspondeFiltro;

    });


    // VERIFICAR SE EXISTEM TAREFAS

    if (tarefasFiltradas.length === 0) {

        const linha = document.createElement("tr");

        const celula = document.createElement("td");

        celula.colSpan = 5;

        celula.className = "empty";

        celula.textContent = "Nenhuma tarefa encontrada.";

        linha.appendChild(celula);

        listaTarefas.appendChild(linha);

        return;
    }


    // PERCORRER TAREFAS

    tarefasFiltradas.forEach(tarefa => {

        const linha = document.createElement("tr");


        // CÓDIGO

        const colunaCodigo = document.createElement("td");

        colunaCodigo.textContent = tarefa.codigo;


        // TÍTULO

        const colunaTitulo = document.createElement("td");

        colunaTitulo.textContent = tarefa.titulo;

        if (tarefa.concluida) {
            colunaTitulo.className = "task-done";
        }


        // PRIORIDADE

        const colunaPrioridade = document.createElement("td");

        const badgePrioridade = document.createElement("span");

        const dadosPrioridade = obterPrioridade(tarefa.prioridade);

        badgePrioridade.className =
            "priority " + dadosPrioridade.classe;

        badgePrioridade.textContent = dadosPrioridade.nome;

        colunaPrioridade.appendChild(badgePrioridade);


        // STATUS

        const colunaStatus = document.createElement("td");

        const badgeStatus = document.createElement("span");

        badgeStatus.className = tarefa.concluida
            ? "task-status completed"
            : "task-status pending";

        badgeStatus.textContent = tarefa.concluida
            ? "Concluída"
            : "Pendente";

        colunaStatus.appendChild(badgeStatus);


        // AÇÕES

        const colunaAcoes = document.createElement("td");


        // BOTÃO CONCLUIR

        if (!tarefa.concluida) {

            const btnConcluir = document.createElement("button");

            btnConcluir.textContent = "Concluir";

            btnConcluir.className = "btn-concluir";

            btnConcluir.addEventListener("click", function() {

                concluirTarefa(tarefa.codigo);

            });

            colunaAcoes.appendChild(btnConcluir);

        }


        // BOTÃO ALTERAR PRIORIDADE

        const btnPrioridade = document.createElement("button");

        btnPrioridade.textContent = "Prioridade";

        btnPrioridade.className = "btn-prioridade";

        btnPrioridade.addEventListener("click", function() {

            alterarPrioridade(tarefa.codigo);

        });

        colunaAcoes.appendChild(btnPrioridade);


        // BOTÃO EXCLUIR

        const btnExcluir = document.createElement("button");

        btnExcluir.textContent = "Excluir";

        btnExcluir.className = "btn-excluir";

        btnExcluir.addEventListener("click", function() {

            excluirTarefa(tarefa.codigo);

        });

        colunaAcoes.appendChild(btnExcluir);


        // ADICIONAR COLUNAS À LINHA

        linha.append(
            colunaCodigo,
            colunaTitulo,
            colunaPrioridade,
            colunaStatus,
            colunaAcoes
        );

        listaTarefas.appendChild(linha);

    });

}


// ========================================
// MARCAR TAREFA COMO CONCLUÍDA
// ========================================

function concluirTarefa(codigo) {

    const tarefa = tarefas.find(
        tarefa => tarefa.codigo === codigo
    );

    if (!tarefa) return;

    if (tarefa.concluida) {

        alert("Esta tarefa já foi concluída!");

        return;
    }

    const confirmar = confirm(
        `Deseja marcar a tarefa "${tarefa.titulo}" como concluída?`
    );

    if (!confirmar) return;


    tarefa.concluida = true;

    salvarTarefas();

    atualizarSistema();

    alert("Tarefa concluída com sucesso!");

}


// ========================================
// ALTERAR PRIORIDADE DA TAREFA
// ========================================

function alterarPrioridade(codigo) {

    const tarefa = tarefas.find(
        tarefa => tarefa.codigo === codigo
    );

    if (!tarefa) return;


    const novaPrioridade = prompt(
        `Tarefa: ${tarefa.titulo}\n\n` +
        "Prioridade atual: " + tarefa.prioridade + "\n\n" +
        "Informe a nova prioridade:\n" +
        "1 - Alta\n" +
        "2 - Média\n" +
        "3 - Baixa"
    );


    // CANCELAR OPERAÇÃO

    if (novaPrioridade === null) return;


    // VALIDAR NOVA PRIORIDADE

    const numero = Number(novaPrioridade.trim());

    if (
        novaPrioridade.trim() === "" ||
        !Number.isInteger(numero) ||
        numero < 1 ||
        numero > 3
    ) {

        alert("Prioridade inválida! Informe 1, 2 ou 3.");

        return;
    }


    // ATUALIZAR PRIORIDADE

    tarefa.prioridade = numero;

    salvarTarefas();

    atualizarSistema();

    alert("Prioridade alterada com sucesso!");

}


// ========================================
// EXCLUIR TAREFA
// ========================================

function excluirTarefa(codigo) {

    const confirmar = confirm(
        "Deseja realmente excluir esta tarefa?"
    );

    if (!confirmar) return;


    tarefas = tarefas.filter(
        tarefa => tarefa.codigo !== codigo
    );

    salvarTarefas();

    atualizarSistema();

    alert("Tarefa excluída com sucesso!");

}


// ========================================
// PESQUISAR TAREFAS
// ========================================

pesquisa.addEventListener("input", function() {

    listarTarefas();

});


// ========================================
// FILTRAR TAREFAS
// ========================================

const botoesFiltro = document.querySelectorAll(".filter-btn");

botoesFiltro.forEach(botao => {

    botao.addEventListener("click", function() {

        filtroAtual = botao.dataset.filtro;

        // Remover seleção anterior

        botoesFiltro.forEach(btn => {
            btn.classList.remove("active");
        });

        // Ativar filtro selecionado

        botao.classList.add("active");

        listarTarefas();

    });

});


// ========================================
// ATUALIZAR INDICADORES
// ========================================

function atualizarDashboard() {

    const total = tarefas.length;

    const concluidas = tarefas.filter(
        tarefa => tarefa.concluida
    ).length;

    const pendentes = total - concluidas;


    document.getElementById("totalTarefas").textContent = total;

    document.getElementById("tarefasConcluidas").textContent = concluidas;

    document.getElementById("tarefasPendentes").textContent = pendentes;

}


// ========================================
// ATUALIZAR SISTEMA
// ========================================

function atualizarSistema() {

    listarTarefas();

    atualizarDashboard();

}


// ========================================
// INICIALIZAR APLICAÇÃO
// ========================================

atualizarSistema();
