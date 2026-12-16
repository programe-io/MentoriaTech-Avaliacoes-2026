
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

// Formulário
const formTarefa = document.getElementById("form-tarefa");

const inputTitulo = document.getElementById("input-titulo");

// Lista de tarefas
const listaTarefas = document.getElementById("lista-tarefas");

// Campo de busca
const inputBusca = document.getElementById("input-busca");

// Botões de filtro
const btnTodas = document.getElementById("btn-todas");

const btnPendentes = document.getElementById("btn-pendentes");

const btnConcluidas = document.getElementById("btn-concluidas");

// Mensagem de lista vazia
const mensagemVazia = document.getElementById("mensagem-vazia");


// ==========================================
// 4. MAPEAMENTO DOS CARDS DE RESUMO
// ==========================================

const elementoTotal = document.getElementById("quantidade-total");

const elementoPendentes = document.getElementById("quantidade-pendentes");

const elementoConcluidas = document.getElementById("quantidade-concluidas");


// ==========================================
// 5. MAPEAMENTO DA BARRA DE PROGRESSO
// ==========================================

const barraPreenchida = document.getElementById("barra-preenchida");

const textoProgresso = document.getElementById("texto-progresso");


// ==========================================
// 6. CONTROLE DOS FILTROS
// ==========================================

let filtroAtual = "todas";

let textoBusca = "";


// ==========================================
// 7. FUNÇÃO FILTRAR POR STATUS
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
// 8. FUNÇÃO FILTRAR POR BUSCA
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
// 9. FUNÇÃO ATUALIZAR RESUMO
// ==========================================

function atualizarResumo() {

    // Quantidade total de tarefas
    const total = tarefas.length;

    // Quantidade de tarefas concluídas
    const concluidas = tarefas.filter(function(tarefa) {

        return tarefa.concluida === true;

    }).length;

    // Quantidade de tarefas pendentes
    const pendentes = tarefas.filter(function(tarefa) {

        return tarefa.concluida === false;

    }).length;


    // Atualiza os cards na tela

    elementoTotal.textContent = total;

    elementoPendentes.textContent = pendentes;

    elementoConcluidas.textContent = concluidas;


    // ======================================
    // 10. CÁLCULO DO PERCENTUAL DE PROGRESSO
    // ======================================

    let percentual = 0;

    if (total > 0) {

        percentual = Math.round((concluidas / total) * 100);

    }


    // ======================================
    // 11. ATUALIZAÇÃO DA BARRA DE PROGRESSO
    // ======================================

    barraPreenchida.style.width = percentual + "%";


    // Atualiza o texto do progresso

    textoProgresso.textContent = percentual + "% concluída";

}


// ==========================================
// 12. FUNÇÃO DE RENDERIZAÇÃO
// ==========================================

function render() {

    // Limpa a lista atual
    listaTarefas.innerHTML = "";

    // Aplica o filtro por status
    let lista = filtrarPorStatus(tarefas);

    // Aplica a busca por texto
    lista = filtrarPorBusca(lista);


    // Percorre as tarefas filtradas
    lista.forEach(function(tarefa) {

        // Cria o elemento HTML
        const item = document.createElement("li");

        // Define o texto
        item.textContent = tarefa.titulo;

        // Verifica o estado da tarefa
        if (tarefa.concluida) {

            item.classList.add("concluida");

        }

        // Evento de clique na tarefa
        item.addEventListener("click", function() {

            // Altera o estado
            tarefa.concluida = !tarefa.concluida;

            // Atualiza a página
            render();

        });

        // Insere na lista
        listaTarefas.appendChild(item);

    });


    // Mensagem quando não existem resultados
    if (lista.length === 0) {

        mensagemVazia.textContent = "Nenhuma tarefa encontrada.";

    } else {

        mensagemVazia.textContent = "";

    }


    // Atualiza os contadores e o progresso
    atualizarResumo();

}


// ==========================================
// 13. EVENTOS DOS BOTÕES DE FILTRO
// ==========================================

btnTodas.addEventListener("click", function() {

    filtroAtual = "todas";

    render();

});


btnPendentes.addEventListener("click", function() {

    filtroAtual = "pendentes";

    render();

});


btnConcluidas.addEventListener("click", function() {

    filtroAtual = "concluidas";

    render();

});


// ==========================================
// 14. EVENTO DO CAMPO DE BUSCA
// ==========================================

inputBusca.addEventListener("input", function() {

    textoBusca = inputBusca.value.trim();

    render();

});


// ==========================================
// 15. CADASTRO DE NOVAS TAREFAS
// ==========================================

formTarefa.addEventListener("submit", function(event) {

    // Impede o envio tradicional
    event.preventDefault();

    // Captura o título digitado
    const novoTitulo = inputTitulo.value.trim();

    // Valida o campo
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

    // Adiciona ao array
    tarefas.push(novaTarefa);

    // Limpa o campo
    inputTitulo.value = "";

    // Atualiza a aplicação
    render();

});


// ==========================================
// 16. PRIMEIRA RENDERIZAÇÃO
// ==========================================

render();
