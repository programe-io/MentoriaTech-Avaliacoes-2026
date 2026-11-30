
const formTarefa = document.getElementById("formTarefa");
const inputTitulo = document.getElementById("titulo");
const prioridade = document.getElementById("prioridade");
const listaTarefas = document.getElementById("listaTarefas");
const busca = document.getElementById("busca");
const filtro = document.getElementById("filtro");

const total = document.getElementById("total");
const pendentes = document.getElementById("pendentes");
const concluidas = document.getElementById("concluidas");
const mensagemVazia = document.getElementById("mensagemVazia");

let tarefas = [];
let contador = 0;

function gerarCodigo() {
    contador++;
    return contador;
}

// Cadastrar tarefa
formTarefa.addEventListener("submit", function(event) {
    event.preventDefault();

    const titulo = inputTitulo.value.trim();

    if (titulo === "") {
        alert("Digite o título da tarefa!");
        return;
    }

    const tarefa = {
        id: gerarCodigo(),
        titulo: titulo,
        prioridade: prioridade.value,
        concluida: false
    };

    tarefas.push(tarefa);

    inputTitulo.value = "";
    prioridade.value = "Baixa";

    render();
});

// Renderizar tarefas
function render() {
    listaTarefas.innerHTML = "";

    let lista = tarefas.filter(function(tarefa) {
        if (filtro.value === "Pendentes") {
            return !tarefa.concluida;
        }

        if (filtro.value === "Concluidas") {
            return tarefa.concluida;
        }

        return true;
    });

    const termo = busca.value.toLowerCase().trim();

    lista = lista.filter(function(tarefa) {
        return tarefa.titulo.toLowerCase().includes(termo);
    });

    lista.forEach(function(tarefa) {
        const li = document.createElement("li");

        li.classList.add("tarefa");

        if (tarefa.concluida) {
            li.classList.add("concluida");
        }

        const info = document.createElement("div");
        info.classList.add("info");

        const titulo = document.createElement("h3");
        titulo.textContent = tarefa.titulo;

        const detalhe = document.createElement("small");
        detalhe.textContent =
            "Prioridade: " + tarefa.prioridade +
            " | Código: " + tarefa.id;

        info.appendChild(titulo);
        info.appendChild(detalhe);

        const acoes = document.createElement("div");
        acoes.classList.add("acoes");

        const btnConcluir = document.createElement("button");
        btnConcluir.textContent = tarefa.concluida
            ? "Reabrir"
            : "Concluir";
        btnConcluir.classList.add("btn-concluir");

        btnConcluir.addEventListener("click", function() {
            tarefa.concluida = !tarefa.concluida;
            render();
        });

        const btnEditar = document.createElement("button");
        btnEditar.textContent = "Editar";
        btnEditar.classList.add("btn-editar");

        btnEditar.addEventListener("click", function() {
            const novoTitulo = prompt(
                "Digite o novo título:",
                tarefa.titulo
            );

            if (novoTitulo !== null && novoTitulo.trim() !== "") {
                tarefa.titulo = novoTitulo.trim();
                render();
            }
        });

        const btnExcluir = document.createElement("button");
        btnExcluir.textContent = "Excluir";
        btnExcluir.classList.add("btn-excluir");

        btnExcluir.addEventListener("click", function() {
            if (confirm("Deseja excluir esta tarefa?")) {
                tarefas = tarefas.filter(function(item) {
                    return item.id !== tarefa.id;
                });

                render();
            }
        });

        acoes.appendChild(btnConcluir);
        acoes.appendChild(btnEditar);
        acoes.appendChild(btnExcluir);

        li.appendChild(info);
        li.appendChild(acoes);

        listaTarefas.appendChild(li);
    });

    mensagemVazia.style.display =
        lista.length === 0 ? "block" : "none";

    atualizarEstatisticas();
}

// Atualizar estatísticas
function atualizarEstatisticas() {
    total.textContent = tarefas.length;

    pendentes.textContent = tarefas.filter(
        tarefa => !tarefa.concluida
    ).length;

    concluidas.textContent = tarefas.filter(
        tarefa => tarefa.concluida
    ).length;
}

// Eventos de busca e filtro
busca.addEventListener("input", render);
filtro.addEventListener("change", render);

// Inicialização
render();
