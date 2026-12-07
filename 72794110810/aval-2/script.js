
let tarefas = [];
let proximoCodigo = 1;

const formulario = document.getElementById("formulario");
const tituloInput = document.getElementById("titulo");
const prioridadeInput = document.getElementById("prioridade");

// CADASTRAR TAREFA
formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const titulo = tituloInput.value.trim();
    const prioridade = Number(prioridadeInput.value);

    if (titulo.length < 5) {
        alert("O título deve possuir pelo menos 5 caracteres!");
        return;
    }

    if (![1, 2, 3].includes(prioridade)) {
        alert("Prioridade inválida!");
        return;
    }

    const novaTarefa = {
        codigo: proximoCodigo,
        titulo: titulo,
        prioridade: prioridade,
        concluida: false
    };

    tarefas.push(novaTarefa);
    proximoCodigo++;

    formulario.reset();

    atualizarSistema();
});

// LISTAR TAREFAS
function listarTarefas() {
    const pendentes = document.getElementById("listaPendentes");
    const concluidas = document.getElementById("listaConcluidas");

    pendentes.innerHTML = "";
    concluidas.innerHTML = "";

    tarefas.forEach(function(tarefa) {

        const card = document.createElement("div");
        card.classList.add("task");

        if (tarefa.concluida) {
            card.classList.add("done");
        }

        const titulo = document.createElement("h3");
        titulo.textContent = tarefa.titulo;

        const codigo = document.createElement("p");
        codigo.textContent = "Código: " + tarefa.codigo;

        const etiqueta = document.createElement("span");

        if (tarefa.prioridade === 1) {
            etiqueta.textContent = "Prioridade alta";
            etiqueta.className = "badge alta";
        } else if (tarefa.prioridade === 2) {
            etiqueta.textContent = "Prioridade média";
            etiqueta.className = "badge media";
        } else {
            etiqueta.textContent = "Prioridade baixa";
            etiqueta.className = "badge baixa";
        }

        // SELETOR DE PRIORIDADE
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

        // BOTÕES
        const botoes = document.createElement("div");
        botoes.classList.add("task-buttons");

        const status = document.createElement("button");
        status.classList.add("btn-status");
        status.textContent = tarefa.concluida ? "Reabrir" : "Concluir";

        status.addEventListener("click", function() {
            concluirTarefa(tarefa.codigo);
        });

        const excluir = document.createElement("button");
        excluir.classList.add("btn-delete");
        excluir.textContent = "Excluir";

        excluir.addEventListener("click", function() {
            excluirTarefa(tarefa.codigo);
        });

        botoes.appendChild(status);
        botoes.appendChild(excluir);

        card.appendChild(titulo);
        card.appendChild(codigo);
        card.appendChild(etiqueta);
        card.appendChild(seletor);
        card.appendChild(botoes);

        if (tarefa.concluida) {
            concluidas.appendChild(card);
        } else {
            pendentes.appendChild(card);
        }
    });

    if (pendentes.children.length === 0) {
        pendentes.innerHTML = '<div class="empty">Nenhuma tarefa pendente.</div>';
    }

    if (concluidas.children.length === 0) {
        concluidas.innerHTML = '<div class="empty">Nenhuma tarefa concluída.</div>';
    }
}

// CONCLUIR TAREFA
function concluirTarefa(codigo) {
    const tarefa = tarefas.find(function(item) {
        return item.codigo === codigo;
    });

    if (tarefa) {
        tarefa.concluida = !tarefa.concluida;
    }

    atualizarSistema();
}

// ALTERAR PRIORIDADE
function alterarPrioridade(codigo, prioridade) {
    const tarefa = tarefas.find(function(item) {
        return item.codigo === codigo;
    });

    if (tarefa && [1, 2, 3].includes(prioridade)) {
        tarefa.prioridade = prioridade;
    }

    atualizarSistema();
}

// EXCLUIR TAREFA
function excluirTarefa(codigo) {
    tarefas = tarefas.filter(function(item) {
        return item.codigo !== codigo;
    });

    atualizarSistema();
}

// ATUALIZAR PAINEL
function atualizarSistema() {
    const total = tarefas.length;

    const concluidas = tarefas.filter(function(item) {
        return item.concluida;
    }).length;

    const pendentes = total - concluidas;

    document.getElementById("total").textContent = total;
    document.getElementById("pendentes").textContent = pendentes;
    document.getElementById("concluidas").textContent = concluidas;

    document.getElementById("quantPendentes").textContent = pendentes;
    document.getElementById("quantConcluidas").textContent = concluidas;

    listarTarefas();
}

// INICIALIZAR SISTEMA
atualizarSistema();
