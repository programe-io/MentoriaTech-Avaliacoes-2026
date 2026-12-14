
// GERENCIADOR DE TAREFAS

const formulario = document.getElementById("formTarefa");
const campoTarefa = document.getElementById("novaTarefa");
const listaTarefas = document.getElementById("listaTarefas");

const totalTarefas = document.getElementById("totalTarefas");
const tarefasConcluidas = document.getElementById("tarefasConcluidas");
const tarefasPendentes = document.getElementById("tarefasPendentes");
const mensagemVazia = document.getElementById("mensagemVazia");

// CARREGAR TAREFAS SALVAS

let tarefas = [];

try {
    tarefas = JSON.parse(
        localStorage.getItem("minhasTarefas")
    ) || [];
} catch (erro) {
    tarefas = [];
}

// SALVAR TAREFAS

function salvarTarefas() {
    localStorage.setItem(
        "minhasTarefas",
        JSON.stringify(tarefas)
    );
}

// ATUALIZAR ESTATÍSTICAS

function atualizarEstatisticas() {

    const concluidas = tarefas.filter(
        tarefa => tarefa.concluida
    ).length;

    const pendentes = tarefas.length - concluidas;

    totalTarefas.textContent = tarefas.length;
    tarefasConcluidas.textContent = concluidas;
    tarefasPendentes.textContent = pendentes;
}

// MOSTRAR TAREFAS NA TELA

function mostrarTarefas() {

    listaTarefas.innerHTML = "";

    mensagemVazia.style.display =
        tarefas.length === 0 ? "block" : "none";

    tarefas.forEach(function(tarefa) {

        const item = document.createElement("li");
        item.className = "item-tarefa";

        if (tarefa.concluida) {
            item.classList.add("concluida");
        }

        // Área da tarefa

        const conteudo = document.createElement("div");
        conteudo.className = "conteudo-tarefa";

        // Checkbox

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = tarefa.concluida;

        checkbox.addEventListener("change", function() {

            tarefa.concluida = checkbox.checked;

            salvarTarefas();
            mostrarTarefas();

        });

        // Texto da tarefa

        const texto = document.createElement("span");
        texto.textContent = tarefa.nome;

        conteudo.appendChild(checkbox);
        conteudo.appendChild(texto);

        // Botão excluir

        const botaoExcluir = document.createElement("button");
        botaoExcluir.textContent = "Excluir";
        botaoExcluir.className = "btn-excluir";

        botaoExcluir.addEventListener("click", function() {

            tarefas = tarefas.filter(
                item => item.id !== tarefa.id
            );

            salvarTarefas();
            mostrarTarefas();

        });

        // Montagem do item

        item.appendChild(conteudo);
        item.appendChild(botaoExcluir);

        listaTarefas.appendChild(item);

    });

    atualizarEstatisticas();
}

// ADICIONAR NOVA TAREFA

formulario.addEventListener("submit", function(evento) {

    evento.preventDefault();

    const nome = campoTarefa.value.trim();

    if (nome === "") {
        alert("Digite uma tarefa antes de adicionar!");
        return;
    }

    const novaAtividade = {
        id: Date.now() + Math.random(),
        nome: nome,
        concluida: false
    };

    tarefas.push(novaAtividade);

    salvarTarefas();

    mostrarTarefas();

    campoTarefa.value = "";
    campoTarefa.focus();

});

// INICIALIZAR O SISTEMA

mostrarTarefas();
