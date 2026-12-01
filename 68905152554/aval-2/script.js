
let tarefas = [];
let codigo = 1;
let filtroAtual = "todos";

const formulario = document.getElementById("formulario");
const tituloInput = document.getElementById("titulo");
const prioridadeInput = document.getElementById("prioridade");
const lista = document.getElementById("lista");

// CADASTRAR TAREFA
formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const titulo = tituloInput.value.trim();
    const prioridade = Number(prioridadeInput.value);

    if (titulo.length < 5) {
        alert("O título precisa ter pelo menos 5 caracteres.");
        return;
    }

    if (![1, 2, 3].includes(prioridade)) {
        alert("Escolha uma prioridade válida.");
        return;
    }

    const novaTarefa = {
        codigo: codigo,
        titulo: titulo,
        prioridade: prioridade,
        concluida: false
    };

    tarefas.push(novaTarefa);
    codigo++;

    formulario.reset();

    atualizarSistema();
});

// LISTAR TAREFAS
function listarTarefas() {
    lista.innerHTML = "";

    let tarefasFiltradas = tarefas.filter(function(tarefa) {
        if (filtroAtual === "pendentes") {
            return !tarefa.concluida;
        }

        if (filtroAtual === "concluidas") {
            return tarefa.concluida;
        }

        return true;
    });

    if (tarefasFiltradas.length === 0) {
        lista.innerHTML = `
            <div class="empty">
                Nenhuma tarefa encontrada.
            </div>
        `;
        return;
    }

    tarefasFiltradas.forEach(function(tarefa) {
        const card = document.createElement("div");
        card.classList.add("task");

        if (tarefa.concluida) {
            card.classList.add("completed");
        }

        // Checkbox
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.classList.add("check");
        checkbox.checked = tarefa.concluida;

        checkbox.addEventListener("change", function() {
            concluirTarefa(tarefa.codigo);
        });

        // Conteúdo
        const conteudo = document.createElement("div");
        conteudo.classList.add("task-content");

        const titulo = document.createElement("h3");
        titulo.textContent = tarefa.titulo;

        const descricao = document.createElement("p");
        descricao.textContent = "Código: " + tarefa.codigo;

        conteudo.appendChild(titulo);
        conteudo.appendChild(descricao);

        // Área direita
        const direita = document.createElement("div");
        direita.classList.add("task-right");

        // Prioridade
        const etiqueta = document.createElement("span");
        etiqueta.classList.add("priority", "priority-" + tarefa.prioridade);

        if (tarefa.prioridade === 1) {
            etiqueta.textContent = "Alta";
        } else if (tarefa.prioridade === 2) {
            etiqueta.textContent = "Média";
        } else {
            etiqueta.textContent = "Baixa";
        }

        // Alterar prioridade
        const seletor = document.createElement("select");

        seletor.innerHTML = `
            <option value="1">Alta</option>
            <option value="2">Média</option>
            <option value="3">Baixa</option>
        `;

        seletor.value = tarefa.prioridade;

        seletor.addEventListener("change", function() {
            alterarPrioridade(tarefa.codigo, Number(seletor.value));
        });

        // Excluir
        const botaoExcluir = document.createElement("button");
        botaoExcluir.classList.add("delete");
        botaoExcluir.textContent = "×";
        botaoExcluir.title = "Excluir tarefa";

        botaoExcluir.addEventListener("click", function() {
            excluirTarefa(tarefa.codigo);
        });

        direita.appendChild(etiqueta);
        direita.appendChild(seletor);
        direita.appendChild(botaoExcluir);

        card.appendChild(checkbox);
        card.appendChild(conteudo);
        card.appendChild(direita);

        lista.appendChild(card);
    });
}

// CONCLUIR TAREFA
function concluirTarefa(codigoTarefa) {
    const tarefa = tarefas.find(function(item) {
        return item.codigo === codigoTarefa;
    });

    if (tarefa) {
        tarefa.concluida = !tarefa.concluida;
    }

    atualizarSistema();
}

// ALTERAR PRIORIDADE
function alterarPrioridade(codigoTarefa, novaPrioridade) {
    const tarefa = tarefas.find(function(item) {
        return item.codigo === codigoTarefa;
    });

    if (tarefa && [1, 2, 3].includes(novaPrioridade)) {
        tarefa.prioridade = novaPrioridade;
    }

    atualizarSistema();
}

// EXCLUIR TAREFA
function excluirTarefa(codigoTarefa) {
    tarefas = tarefas.filter(function(item) {
        return item.codigo !== codigoTarefa;
    });

    atualizarSistema();
}

// FILTROS
document.querySelectorAll(".filter").forEach(function(botao) {
    botao.addEventListener("click", function() {
        document.querySelectorAll(".filter").forEach(function(item) {
            item.classList.remove("active");
        });

        botao.classList.add("active");

        filtroAtual = botao.dataset.filtro;

        listarTarefas();
    });
});

// ATUALIZAR INDICADORES
function atualizarSistema() {
    const total = tarefas.length;

    const concluidas = tarefas.filter(function(item) {
        return item.concluida;
    }).length;

    const pendentes = total - concluidas;

    document.getElementById("total").textContent = total;
    document.getElementById("pendentes").textContent = pendentes;
    document.getElementById("concluidas").textContent = concluidas;

    document.getElementById("contador").textContent =
        total + (total === 1 ? " tarefa" : " tarefas");

    listarTarefas();
}

// INICIALIZAÇÃO
atualizarSistema();
