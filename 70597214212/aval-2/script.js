
let tarefas = [];
let proximoCodigo = 1;

const formulario = document.getElementById("formTarefa");
const lista = document.getElementById("listaTarefas");
const mensagem = document.getElementById("mensagem");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const titulo = document.getElementById("titulo").value.trim();
    const prioridade = Number(document.getElementById("prioridade").value);

    if (titulo.length < 5) {
        mensagem.textContent = "O título deve ter pelo menos 5 caracteres!";
        mensagem.style.color = "red";
        return;
    }

    if (![1, 2, 3].includes(prioridade)) {
        mensagem.textContent = "Prioridade inválida!";
        mensagem.style.color = "red";
        return;
    }

    const tarefa = {
        codigo: proximoCodigo++,
        titulo: titulo,
        prioridade: prioridade,
        concluida: false
    };

    tarefas.push(tarefa);

    mensagem.textContent = "Tarefa cadastrada com sucesso!";
    mensagem.style.color = "green";

    formulario.reset();
    listarTarefas();
});

function listarTarefas() {
    lista.innerHTML = "";

    if (tarefas.length === 0) {
        lista.textContent = "Nenhuma tarefa cadastrada.";
        return;
    }

    tarefas.forEach(function(tarefa) {
        const div = document.createElement("div");
        div.className = "tarefa";

        const titulo = document.createElement("h3");
        titulo.textContent = tarefa.titulo;

        if (tarefa.concluida) {
            titulo.classList.add("concluida");
        }

        const codigo = document.createElement("p");
        codigo.textContent = "Código: " + tarefa.codigo;

        const prioridade = document.createElement("p");
        prioridade.textContent =
            "Prioridade: " +
            (tarefa.prioridade === 1 ? "Alta" :
             tarefa.prioridade === 2 ? "Média" : "Baixa");

        const status = document.createElement("p");
        status.textContent = tarefa.concluida ?
            "Status: Concluída" : "Status: Pendente";

        const acoes = document.createElement("div");
        acoes.className = "acoes";

        const concluir = document.createElement("button");
        concluir.textContent = tarefa.concluida ?
            "Reabrir tarefa" : "Concluir";
        concluir.onclick = function() {
            tarefa.concluida = !tarefa.concluida;
            listarTarefas();
        };

        const alterar = document.createElement("button");
        alterar.textContent = "Alterar prioridade";
        alterar.onclick = function() {
            alterarPrioridade(tarefa.codigo);
        };

        acoes.appendChild(concluir);
        acoes.appendChild(alterar);

        div.appendChild(titulo);
        div.appendChild(codigo);
        div.appendChild(prioridade);
        div.appendChild(status);
        div.appendChild(acoes);

        lista.appendChild(div);
    });
}

function alterarPrioridade(codigo) {
    const tarefa = tarefas.find(t => t.codigo === codigo);

    if (!tarefa) return;

    const novaPrioridade = Number(
        prompt("Digite a nova prioridade:\n1 - Alta\n2 - Média\n3 - Baixa")
    );

    if (![1, 2, 3].includes(novaPrioridade)) {
        alert("Prioridade inválida! Escolha 1, 2 ou 3.");
        return;
    }

    tarefa.prioridade = novaPrioridade;

    alert("Prioridade alterada com sucesso!");
    listarTarefas();
}

listarTarefas();
