
let tarefas = [];
let proximoCodigo = 1;

function cadastrarTarefa(titulo, prioridade) {

    if (!titulo || titulo.trim().length < 5) {
        return {
            sucesso: false,
            mensagem: "Erro: O título deve ter no mínimo 5 caracteres."
        };
    }

    const p = parseInt(prioridade);

    if (isNaN(p) || p < 1 || p > 3) {
        return {
            sucesso: false,
            mensagem: "Erro: A prioridade deve ser entre 1 e 3."
        };
    }

    const novaTarefa = {
        codigo: proximoCodigo++,
        titulo: titulo.trim(),
        prioridade: p,
        concluida: false
    };

    tarefas.push(novaTarefa);

    return {
        sucesso: true,
        mensagem: `Tarefa "${novaTarefa.titulo}" cadastrada com sucesso!`
    };
}

function renderizarTarefas() {

    const ul = document.getElementById("listaTarefas");

    if (!ul) return;

    ul.innerHTML = "";

    if (tarefas.length === 0) {
        ul.innerHTML = "<li>Nenhuma tarefa cadastrada.</li>";
        return;
    }

    tarefas.forEach(tarefa => {

        const li = document.createElement("li");

        if (tarefa.prioridade === 1) {
            li.classList.add("alta");
        } else if (tarefa.prioridade === 2) {
            li.classList.add("media");
        } else {
            li.classList.add("baixa");
        }

        if (tarefa.concluida) {
            li.classList.add("concluida");
        }

        li.innerHTML = `
            <strong>${tarefa.titulo}</strong><br>
            Código: ${tarefa.codigo}<br>
            Prioridade: ${tarefa.prioridade === 1 ? "Alta" :
                tarefa.prioridade === 2 ? "Média" : "Baixa"}<br>

            <button class="acao"
                onclick="concluirTarefa(${tarefa.codigo})">
                ${tarefa.concluida ? "Reabrir" : "Concluir"}
            </button>

            <button class="acao excluir"
                onclick="excluirTarefa(${tarefa.codigo})">
                Excluir
            </button>
        `;

        ul.appendChild(li);
    });
}

function concluirTarefa(codigo) {

    const tarefa = tarefas.find(t => t.codigo === codigo);

    if (tarefa) {
        tarefa.concluida = !tarefa.concluida;
        renderizarTarefas();
    }
}

function excluirTarefa(codigo) {

    tarefas = tarefas.filter(t => t.codigo !== codigo);

    renderizarTarefas();
}

document.getElementById("formTarefa")
.addEventListener("submit", function(event) {

    event.preventDefault();

    const titulo = document.getElementById("titulo").value;
    const prioridade = document.getElementById("prioridade").value;

    const resultado = cadastrarTarefa(titulo, prioridade);

    const mensagem = document.getElementById("mensagem");

    mensagem.textContent = resultado.mensagem;
    mensagem.style.color = resultado.sucesso ? "green" : "red";

    if (resultado.sucesso) {
        document.getElementById("formTarefa").reset();
    }

    renderizarTarefas();
});

renderizarTarefas();
