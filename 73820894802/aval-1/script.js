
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
    }
];


// ==========================================
// 2. GERAÇÃO AUTOMÁTICA DE CÓDIGO
// ==========================================

let contadorCodigo = 2;

function gerarCodigo() {
    return ++contadorCodigo;
}


// ==========================================
// 3. MAPEAMENTO DOS ELEMENTOS DO DOM
// ==========================================

const formTarefa = document.getElementById("form-tarefa");

const inputTitulo = document.getElementById("input-titulo");

const listaTarefas = document.getElementById("lista-tarefas");


// ==========================================
// 4. FUNÇÃO DE RENDERIZAÇÃO
// ==========================================

function render() {

    // Limpa a lista antes de renderizar novamente
    listaTarefas.innerHTML = "";

    // Percorre todas as tarefas do array
    tarefas.forEach(function(tarefa) {

        // Cria um elemento HTML li
        const item = document.createElement("li");

        // Insere o título da tarefa
        item.textContent = tarefa.titulo;

        // Verifica se a tarefa está concluída
        if (tarefa.concluida === true) {

            item.style.textDecoration = "line-through";

            item.style.color = "#888";

        }

        // Adiciona o item dentro da lista
        listaTarefas.appendChild(item);

    });

}


// ==========================================
// 5. CHAMADA INICIAL DA RENDERIZAÇÃO
// ==========================================

render();


// ==========================================
// 6. EVENTO DE SUBMISSÃO DO FORMULÁRIO
// ==========================================

formTarefa.addEventListener("submit", function(event) {

    // Impede o recarregamento da página
    event.preventDefault();

    // Captura o texto digitado e remove espaços
    const novoTitulo = inputTitulo.value.trim();

    // Verifica se o campo está vazio
    if (novoTitulo === "") {

        alert("Digite o título de uma tarefa!");

        return;

    }

    // Cria um novo objeto de tarefa
    const novaTarefa = {

        id: gerarCodigo(),

        titulo: novoTitulo,

        concluida: false

    };

    // Adiciona a nova tarefa ao array
    tarefas.push(novaTarefa);

    // Limpa o campo de texto
    inputTitulo.value = "";

    // Atualiza a lista na tela
    render();

});
