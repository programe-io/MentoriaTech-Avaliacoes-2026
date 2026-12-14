
const tarefas = [];

let geradorDeCodigo = 0;

// Capturando os elementos HTML

const titulo = document.querySelector("#titulo");
const prioridade = document.querySelector("#prioridade");

const codigoAlterar = document.querySelector("#codigoAlterar");
const novaPrioridade = document.querySelector("#novaPrioridade");

const resultado = document.querySelector("#resultado");


// Função para gerar códigos sequenciais

function gerarCodigo() {
    geradorDeCodigo++;
    return geradorDeCodigo;
}


// Função para validar os dados da tarefa

function validarDadosDaTarefa(titulo, prioridade) {

    if (titulo.trim().length < 5) {
        alert("O título deve ter no mínimo 5 caracteres!");
        return false;
    }

    if (prioridade < 1 || prioridade > 3) {
        alert("A prioridade deve ser entre 1 e 3!");
        return false;
    }

    return true;
}


// Função para cadastrar uma tarefa

function cadastrarTarefa() {

    const tituloTarefa = titulo.value.trim();
    const prioridadeTarefa = Number(prioridade.value);

    if (titulo.value.trim() === "" || prioridade.value === "") {
        alert("Preencha todos os campos!");
        return;
    }

    if (!validarDadosDaTarefa(tituloTarefa, prioridadeTarefa)) {
        return;
    }

    const tarefa = {
        codigo: gerarCodigo(),
        titulo: tituloTarefa,
        prioridade: prioridadeTarefa,
        concluida: false
    };

    tarefas.push(tarefa);

    alert("Tarefa cadastrada com sucesso!");

    titulo.value = "";
    prioridade.value = "";

    listarTarefas();
}


// Função para listar as tarefas

function listarTarefas() {

    resultado.innerHTML = "";

    if (tarefas.length === 0) {
        resultado.textContent = "Nenhuma tarefa cadastrada.";
        return;
    }

    tarefas.forEach(function(tarefa) {

        const div = document.createElement("div");

        div.classList.add("tarefa");

        if (tarefa.concluida) {
            div.classList.add("concluida");
        }

        div.innerHTML = `
            <h3>${tarefa.titulo}</h3>

            <p>Código: ${tarefa.codigo}</p>

            <p>Prioridade: ${tarefa.prioridade}</p>

            <p class="status">
                Status: ${tarefa.concluida ? "Concluída" : "Pendente"}
            </p>

            <button onclick="concluirTarefa(${tarefa.codigo})">
                Concluir Tarefa
            </button>
        `;

        resultado.appendChild(div);

    });

}


// Função para buscar tarefa pelo código

function buscarTarefa(codigo) {

    return tarefas.find(function(tarefa) {
        return tarefa.codigo === codigo;
    });

}


// Função para concluir uma tarefa

function concluirTarefa(codigo) {

    const tarefa = buscarTarefa(codigo);

    if (!tarefa) {
        alert("Tarefa não encontrada!");
        return;
    }

    if (tarefa.concluida) {
        alert("Essa tarefa já foi concluída!");
        return;
    }

    tarefa.concluida = true;

    alert("Tarefa concluída com sucesso!");

    listarTarefas();
}


// Função para alterar a prioridade

function alterarPrioridade() {

    const codigo = Number(codigoAlterar.value);
    const prioridadeNova = Number(novaPrioridade.value);

    if (codigoAlterar.value === "" || novaPrioridade.value === "") {
        alert("Preencha todos os campos!");
        return;
    }

    if (prioridadeNova < 1 || prioridadeNova > 3) {
        alert("A prioridade deve ser entre 1 e 3!");
        return;
    }

    const tarefa = buscarTarefa(codigo);

    if (!tarefa) {
        alert("Tarefa não encontrada!");
        return;
    }

    tarefa.prioridade = prioridadeNova;

    alert("Prioridade alterada com sucesso!");

    codigoAlterar.value = "";
    novaPrioridade.value = "";

    listarTarefas();
}


// Eventos dos botões

document.querySelector("#btnCadastrar")
    .addEventListener("click", cadastrarTarefa);

document.querySelector("#btnListar")
    .addEventListener("click", listarTarefas);

document.querySelector("#btnAlterar")
    .addEventListener("click", alterarPrioridade);
