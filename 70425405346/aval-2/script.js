let tarefas = [];
let codigo = 1;
let tarefaEditando = null;

const titulo = document.getElementById("titulo");
const prioridade = document.getElementById("prioridade");
const lista = document.getElementById("listaTarefas");
const btAdd = document.getElementById("btAdd");

btAdd.addEventListener("click", adicionarTarefa);

function adicionarTarefa() {
    let nome = titulo.value.trim();
    let nivel = Number(prioridade.value);

    if (nome.length < 5) {
        alert("O título deve ter no mínimo 5 caracteres!");
        return;
    }

    if (![1, 2, 3].includes(nivel)) {
        alert("Prioridade inválida!");
        return;
    }

    if (tarefaEditando !== null) {
        let tarefa = tarefas.find(t => t.codigo === tarefaEditando);

        tarefa.titulo = nome;
        tarefa.prioridade = nivel;

        tarefaEditando = null;
        btAdd.textContent = "Cadastrar Tarefa";

    } else {
        tarefas.push({
            codigo: codigo++,
            titulo: nome,
            prioridade: nivel,
            concluida: false
        });
    }

    titulo.value = "";
    prioridade.value = "1";

    listarTarefas();
}

function listarTarefas() {
    lista.innerHTML = "";

    tarefas.forEach(tarefa => {
        let item = document.createElement("li");

        item.innerHTML = `
            <strong>Código:</strong> ${tarefa.codigo}<br>
            <strong>Título:</strong> ${tarefa.titulo}<br>
            <strong>Prioridade:</strong> ${tarefa.prioridade}
            (${tarefa.prioridade == 1 ? "Alta" : tarefa.prioridade == 2 ? "Média" : "Baixa"})<br>
            <strong>Status:</strong>
            ${tarefa.concluida ? "Concluída" : "Pendente"}<br><br>

            <button onclick="concluirTarefa(${tarefa.codigo})">
                Concluir
            </button>

            <button onclick="editarTarefa(${tarefa.codigo})">
                Editar Tarefa
            </button>

            <button onclick="alterarPrioridade(${tarefa.codigo})">
                Alterar Prioridade
            </button>
        `;

        lista.appendChild(item);
    });
}

function concluirTarefa(codigo) {
    let tarefa = tarefas.find(t => t.codigo === codigo);

    if (tarefa) {
        tarefa.concluida = true;
        listarTarefas();
    }
}

function editarTarefa(codigo) {
    let tarefa = tarefas.find(t => t.codigo === codigo);

    if (tarefa) {
        titulo.value = tarefa.titulo;
        prioridade.value = tarefa.prioridade;

        tarefaEditando = codigo;
        btAdd.textContent = "Salvar Alterações";

        titulo.focus();
    }
}

function alterarPrioridade(codigo) {
    let tarefa = tarefas.find(t => t.codigo === codigo);

    if (tarefa) {
        let novaPrioridade = prompt(
            "Digite a nova prioridade:\n1 - Alta\n2 - Média\n3 - Baixa",
            tarefa.prioridade
        );

        if (novaPrioridade === null) return;

        novaPrioridade = Number(novaPrioridade);

        if (![1, 2, 3].includes(novaPrioridade)) {
            alert("Digite uma prioridade válida: 1, 2 ou 3!");
            return;
        }

        tarefa.prioridade = novaPrioridade;

        listarTarefas();

        alert("Prioridade alterada com sucesso!");
    }
}