
// ==========================================
// 1. ARRAY DE TAREFAS
// ==========================================

const tarefas = [
    {
        id: 1,
        titulo: "Estudar JavaScript",
        concluida: false
    },

    {
        id: 2,
        titulo: "Montar o slide de apresentação do trabalho",
        concluida: true
    },

    {
        id: 3,
        titulo: "Estudar CSS",
        concluida: false
    },

    {
        id: 4,
        titulo: "Ir à academia",
        concluida: true
    },

    {
        id: 5,
        titulo: "Revisar o código da aula",
        concluida: false
    }
];


// ==========================================
// 2. GERAÇÃO AUTOMÁTICA DE CÓDIGO
// ==========================================

let contadorCodigo = 5;

function gerarCodigo() {
    return ++contadorCodigo;
}


// ==========================================
// 3. MAPEAMENTO DOS ELEMENTOS DO DOM
// ==========================================

const formTarefa = document.getElementById("form-tarefa");

const inputTitulo = document.getElementById("input-titulo");

const listaTarefas = document.getElementById("lista-tarefas");

const inputBusca = document.getElementById("input-busca");

const btnTodas = document.getElementById("btn-todas");

const btnPendentes = document.getElementById("btn-pendentes");

const btnConcluidas = document.getElementById("btn-concluidas");

const mensagemVazia = document.getElementById("mensagem-vazia");


// ==========================================
// 4. CONTROLE DOS FILTROS
// ==========================================

let filtroAtual = "todas";

let textoBusca = "";


// ==========================================
// 5. FUNÇÃO FILTRAR POR STATUS
// ==========================================

function filtrarPorStatus(lista) {

    if (filtroAtual === "pendentes") {

        return lista.filter(function(tarefa) {
            return tarefa.concluida === false;
        });

    }

    if (filtroAtual === "concluidas") {

        return lista.filter(function(tarefa) {
            return tarefa.concluida === true;
        });

    }

    return lista;

}


// ==========================================
// 6. FUNÇÃO FILTRAR POR BUSCA
// ==========================================

function filtrarPorBusca(lista) {

    const termo = textoBusca.toLowerCase();

    return lista.filter(function(tarefa) {

        return tarefa.titulo
            .toLowerCase()
            .includes(termo);

    });

}


// ==========================================
// 7. FUNÇÃO DE RENDERIZAÇÃO
// ==========================================

function render() {

    // Limpa a lista visual
    listaTarefas.innerHTML = "";

    // Primeiro aplica o filtro de status
    let lista = filtrarPorStatus(tarefas);

    // Depois aplica o filtro de busca
    lista = filtrarPorBusca(lista);

    // Percorre somente as tarefas filtradas
    lista.forEach(function(tarefa) {

        // Cria um elemento li
        const item = document.createElement("li");

        // Define o título da tarefa
        item.textContent = tarefa.titulo;

        // Verifica se está concluída
        if (tarefa.concluida) {

            item.classList.add("concluida");

        }

        // Evento para alterar o status da tarefa
        item.addEventListener("click", function() {

            // Inverte o estado da tarefa
            tarefa.concluida = !tarefa.concluida;

            // Atualiza a interface
            render();

        });

        // Insere o item na lista
        listaTarefas.appendChild(item);

    });

    // Mensagem quando não existem resultados
    if (lista.length === 0) {

        mensagemVazia.textContent = "Nenhuma tarefa encontrada.";

    } else {

        mensagemVazia.textContent = "";

    }

}


// ==========================================
// 8. EVENTOS DOS BOTÕES DE FILTRO
// ==========================================

// Mostrar todas as tarefas
btnTodas.addEventListener("click", function() {

    filtroAtual = "todas";

    render();

});


// Mostrar tarefas pendentes
btnPendentes.addEventListener("click", function() {

    filtroAtual = "pendentes";

    render();

});


// Mostrar tarefas concluídas
btnConcluidas.addEventListener("click", function() {

    filtroAtual = "concluidas";

    render();

});


// ==========================================
// 9. EVENTO DO CAMPO DE BUSCA
// ==========================================

inputBusca.addEventListener("input", function() {

    // Captura o texto digitado
    textoBusca = inputBusca.value.trim();

    // Atualiza a lista
    render();

});


// ==========================================
// 10. CADASTRO DE NOVAS TAREFAS
// ==========================================

formTarefa.addEventListener("submit", function(event) {

    // Impede o recarregamento da página
    event.preventDefault();

    // Captura o título
    const novoTitulo = inputTitulo.value.trim();

    // Verifica se o campo está vazio
    if (novoTitulo === "") {

        alert("Digite uma tarefa!");

        return;

    }

    // Cria uma nova tarefa
    const novaTarefa = {

        id: gerarCodigo(),

        titulo: novoTitulo,

        concluida: false

    };

    // Adiciona ao array original
    tarefas.push(novaTarefa);

    // Limpa o campo
    inputTitulo.value = "";

    // Atualiza a renderização
    render();

});


// ==========================================
// 11. PRIMEIRA RENDERIZAÇÃO
// ==========================================

render();
