
// Lista para armazenar as tarefas
let tarefas = [];

// Captura os elementos da página
const formulario = document.getElementById("formTarefa");
const listaTarefas = document.getElementById("listaTarefas");
const mensagem = document.getElementById("mensagem");

// Cadastrar uma nova tarefa
formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    // Receber os dados
    const codigo = document.getElementById("codigo").value.trim();
    const titulo = document.getElementById("titulo").value.trim();
    const prioridade = Number(document.getElementById("prioridade").value);

    // Validar o título
    if (titulo.length < 5) {
        mostrarMensagem("O título deve ter no mínimo 5 caracteres!", "red");
        return;
    }

    // Validar a prioridade
    if (![1, 2, 3].includes(prioridade)) {
        mostrarMensagem("A prioridade deve ser 1, 2 ou 3!", "red");
        return;
    }

    // Verificar código repetido
    const existe = tarefas.some(function(tarefa) {
        return tarefa.codigo.toLowerCase() === codigo.toLowerCase();
    });

    if (existe) {
        mostrarMensagem("Esse código já está cadastrado!", "red");
        return;
    }

    // Criar a tarefa
    const novaTarefa = {
        codigo: codigo,
        titulo: titulo,
        prioridade: prioridade,
        concluida: false
    };

    // Adicionar à lista
    tarefas.push(novaTarefa);

    // Atualizar a tabela
    listarTarefas();

    // Limpar formulário
    formulario.reset();

    mostrarMensagem("Tarefa cadastrada com sucesso!", "green");

});


// Mostrar mensagem na tela
function mostrarMensagem(texto, cor) {
    mensagem.textContent = texto;
    mensagem.style.color = cor;
}


// Listar as tarefas cadastradas
function listarTarefas() {

    listaTarefas.innerHTML = "";

    tarefas.forEach(function(tarefa, index) {

        const linha = document.createElement("tr");

        const colunaCodigo = document.createElement("td");
        colunaCodigo.textContent = tarefa.codigo;

        const colunaTitulo = document.createElement("td");
        colunaTitulo.textContent = tarefa.titulo;

        const colunaPrioridade = document.createElement("td");

        const nomesPrioridade = {
            1: "Alta",
            2: "Média",
            3: "Baixa"
        };

        colunaPrioridade.textContent =
            tarefa.prioridade + " - " + nomesPrioridade[tarefa.prioridade];

        const colunaStatus = document.createElement("td");

        if (tarefa.concluida) {
            colunaStatus.textContent = "Concluída";
            colunaStatus.className = "concluida";
        } else {
            colunaStatus.textContent = "Pendente";
            colunaStatus.className = "pendente";
        }

        const colunaAcoes = document.createElement("td");
        colunaAcoes.className = "acoes";

        // Botão para concluir tarefa
        const botaoConcluir = document.createElement("button");
        botaoConcluir.textContent = tarefa.concluida
            ? "Concluída"
            : "Concluir";

        botaoConcluir.className = "botao-concluir";
        botaoConcluir.disabled = tarefa.concluida;

        botaoConcluir.addEventListener("click", function() {
            concluirTarefa(index);
        });

        // Botão para alterar prioridade
        const botaoPrioridade = document.createElement("button");
        botaoPrioridade.textContent = "Alterar Prioridade";
        botaoPrioridade.className = "botao-prioridade";

        botaoPrioridade.addEventListener("click", function() {
            alterarPrioridade(index);
        });

        // Adicionar botões
        colunaAcoes.appendChild(botaoConcluir);
        colunaAcoes.appendChild(botaoPrioridade);

        // Adicionar colunas à linha
        linha.appendChild(colunaCodigo);
        linha.appendChild(colunaTitulo);
        linha.appendChild(colunaPrioridade);
        linha.appendChild(colunaStatus);
        linha.appendChild(colunaAcoes);

        listaTarefas.appendChild(linha);

    });

}


// Marcar tarefa como concluída
function concluirTarefa(index) {

    tarefas[index].concluida = true;

    listarTarefas();

    mostrarMensagem("Tarefa concluída com sucesso!", "green");

}


// Alterar prioridade da tarefa
function alterarPrioridade(index) {

    const novaPrioridade = prompt(
        "Digite a nova prioridade:\n1 - Alta\n2 - Média\n3 - Baixa"
    );

    if (novaPrioridade === null || novaPrioridade.trim() === "") {
        return;
    }

    const prioridade = Number(novaPrioridade);

    // Validar nova prioridade
    if (![1, 2, 3].includes(prioridade)) {
        mostrarMensagem("Prioridade inválida! Digite 1, 2 ou 3.", "red");
        return;
    }

    tarefas[index].prioridade = prioridade;

    listarTarefas();

    mostrarMensagem("Prioridade alterada com sucesso!", "green");

}
