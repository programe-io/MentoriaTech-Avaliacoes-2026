
let tarefas = [];
let codigoAtual = 1;

const formulario = document.getElementById("formTarefa");
const lista = document.getElementById("listaTarefas");
const mensagem = document.getElementById("mensagem");

// Cadastrar tarefa
formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const titulo = document.getElementById("titulo").value.trim();
    const prioridade = Number(document.getElementById("prioridade").value);

    // Validar título
    if (titulo.length < 5) {
        mensagem.textContent = "O título precisa ter pelo menos 5 caracteres!";
        mensagem.style.color = "red";
        return;
    }

    // Validar prioridade
    if (![1, 2, 3].includes(prioridade)) {
        mensagem.textContent = "Prioridade inválida!";
        mensagem.style.color = "red";
        return;
    }

    const tarefa = {
        codigo: codigoAtual++,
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

// Listar tarefas
function listarTarefas() {
    lista.innerHTML = "";

    if (tarefas.length === 0) {
        lista.textContent = "Nenhuma tarefa cadastrada.";
        return;
    }

    tarefas.forEach(function(tarefa) {

        const div = document.createElement("div");

        div.className = tarefa.concluida
            ? "tarefa concluida"
            : "tarefa";

        div.innerHTML = `
            <h3>${tarefa.titulo}</h3>
            <p>Código: ${tarefa.codigo}</p>
            <p>Prioridade: ${tarefa.prioridade}</p>
            <p>Status: ${tarefa.concluida ? "Concluída" : "Pendente"}</p>

            <div class="acoes">
                <button onclick="concluirTarefa(${tarefa.codigo})">
                    Concluir
                </button>

                <button onclick="alterarPrioridade(${tarefa.codigo})">
                    Alterar prioridade
                </button>
            </div>
        `;

        lista.appendChild(div);
    });
}

// Marcar tarefa como concluída
function concluirTarefa(codigo) {

    const tarefa = tarefas.find(function(item) {
        return item.codigo === codigo;
    });

    if (tarefa) {
        tarefa.concluida = true;
        listarTarefas();
    }
}

// Alterar prioridade
function alterarPrioridade(codigo) {

    const tarefa = tarefas.find(function(item) {
        return item.codigo === codigo;
    });

    if (tarefa) {

        const novaPrioridade = prompt(
            "Digite a prioridade:\n1 - Alta\n2 - Média\n3 - Baixa"
        );

        if (novaPrioridade === null) return;

        const prioridade = Number(novaPrioridade);

        if (!["1", "2", "3"].includes(novaPrioridade.trim())) {
            alert("Digite uma prioridade válida: 1, 2 ou 3!");
            return;
        }

        tarefa.prioridade = prioridade;

        listarTarefas();
    }
}

// Mostrar tarefas na tela
listarTarefas();
