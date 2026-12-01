
let tarefas = [];
let proximoCodigo = 1;

const formulario = document.getElementById("formTarefa");
const lista = document.getElementById("listaTarefas");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const titulo = document.getElementById("titulo").value.trim();
    const prioridade = Number(
        document.getElementById("prioridade").value
    );

    // Validar título
    if (titulo.length < 5) {
        alert("O título deve ter no mínimo 5 caracteres!");
        return;
    }

    // Validar prioridade
    if (prioridade < 1 || prioridade > 3) {
        alert("A prioridade deve ser entre 1 e 3!");
        return;
    }

    const tarefa = {
        codigo: proximoCodigo++,
        titulo: titulo,
        prioridade: prioridade,
        concluida: false
    };

    tarefas.push(tarefa);

    formulario.reset();
    atualizarLista();
});

// Listar tarefas
function atualizarLista() {
    lista.innerHTML = "";

    tarefas.forEach(function(tarefa) {
        const item = document.createElement("li");

        if (tarefa.concluida) {
            item.classList.add("concluida");
        }

        const nome = document.createElement("strong");
        nome.textContent = tarefa.titulo;

        const informacao = document.createElement("p");
        informacao.textContent =
            "Código: " + tarefa.codigo +
            " | Prioridade: " + tarefa.prioridade;

        item.appendChild(nome);
        item.appendChild(informacao);

        const acoes = document.createElement("div");
        acoes.className = "acoes";

        // Botão concluir
        const botaoConcluir = document.createElement("button");
        botaoConcluir.textContent = tarefa.concluida
            ? "Desmarcar"
            : "Concluir";

        botaoConcluir.addEventListener("click", function() {
            concluirTarefa(tarefa.codigo);
        });

        // Botão alterar prioridade
        const botaoPrioridade = document.createElement("button");
        botaoPrioridade.textContent = "Alterar prioridade";

        botaoPrioridade.addEventListener("click", function() {
            alterarPrioridade(tarefa.codigo);
        });

        acoes.appendChild(botaoConcluir);
        acoes.appendChild(botaoPrioridade);

        item.appendChild(acoes);
        lista.appendChild(item);
    });
}

// Marcar tarefa como concluída
function concluirTarefa(codigo) {
    const tarefa = tarefas.find(t => t.codigo === codigo);

    if (tarefa) {
        tarefa.concluida = !tarefa.concluida;
        atualizarLista();
    }
}

// Alterar prioridade
function alterarPrioridade(codigo) {
    const tarefa = tarefas.find(t => t.codigo === codigo);

    if (tarefa) {
        const novaPrioridade = Number(
            prompt("Digite a nova prioridade (1 - Alta, 2 - Média, 3 - Baixa):")
        );

        if ([1, 2, 3].includes(novaPrioridade)) {
            tarefa.prioridade = novaPrioridade;
            atualizarLista();
        } else {
            alert("Prioridade inválida! Digite 1, 2 ou 3.");
        }
    }
}
