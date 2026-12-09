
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
            mensagem: "Erro: A prioridade deve ser um valor entre 1 (alta) e 3 (baixa)."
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
        ul.innerHTML = "Nenhuma tarefa cadastrada.";
        return;
    }

    tarefas.forEach(function(tarefa) {
        const li = document.createElement("li");

        li.innerHTML = `
            <strong>Código:</strong> ${tarefa.codigo} <br>
            <strong>Título:</strong> ${tarefa.titulo} <br>
            <strong>Prioridade:</strong> ${tarefa.prioridade} <br>
            <strong>Status:</strong> ${tarefa.concluida ? "Concluída" : "Pendente"}
        `;

        ul.appendChild(li);
    });
}
