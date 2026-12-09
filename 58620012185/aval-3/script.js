
// Array que armazena as tarefas
let tarefas = [];

// Identificador automático
let proximoId = 1;

// Mapeando os elementos HTML
const formulario = document.getElementById("formTarefa");
const campoTarefa = document.getElementById("nomeTarefa");
const listaTarefas = document.getElementById("listaTarefas");

// Função responsável por renderizar as tarefas
function render() {

    // Limpa o conteúdo anterior
    listaTarefas.innerHTML = "";

    // Verifica se o array está vazio
    if (tarefas.length === 0) {
        listaTarefas.innerHTML =
            '<p class="vazio">Nenhuma tarefa cadastrada! 🌸</p>';
        return;
    }

    // Percorre o array e cria os elementos automaticamente
    tarefas.forEach(function(tarefa) {

        const item = document.createElement("div");
        item.className = "item";

        const texto = document.createElement("span");
        texto.textContent = tarefa.id + " - " + tarefa.nome;

        const botao = document.createElement("button");
        botao.textContent = "Excluir";

        // Evento para remover uma tarefa
        botao.addEventListener("click", function() {

            tarefas = tarefas.filter(function(t) {
                return t.id !== tarefa.id;
            });

            render();
        });

        // Adiciona os elementos dentro da página
        item.appendChild(texto);
        item.appendChild(botao);

        listaTarefas.appendChild(item);

    });
}

// Evento de envio do formulário
formulario.addEventListener("submit", function(event) {

    // Impede o recarregamento da página
    event.preventDefault();

    const nome = campoTarefa.value.trim();

    // Verifica se o campo está preenchido
    if (nome === "") {
        alert("Digite uma tarefa antes de adicionar!");
        return;
    }

    // Cria um novo objeto
    const novaTarefa = {
        id: proximoId,
        nome: nome
    };

    // Adiciona o objeto ao array
    tarefas.push(novaTarefa);

    // Incrementa o identificador
    proximoId++;

    // Limpa o campo de texto
    campoTarefa.value = "";

    // Atualiza a tela
    render();

});

// Renderização inicial
render();
