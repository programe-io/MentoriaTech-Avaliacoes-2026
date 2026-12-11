
let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];

const formulario = document.getElementById("formTarefa");
const lista = document.getElementById("listaTarefas");
const pesquisa = document.getElementById("pesquisa");

// Salvar tarefas no navegador
function salvar() {
    localStorage.setItem("tarefas", JSON.stringify(tarefas));
}

// Cadastrar nova tarefa
formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const codigo = document.getElementById("codigo").value.trim();
    const titulo = document.getElementById("titulo").value.trim();
    const prioridade = Number(document.getElementById("prioridade").value);

    // Validar título
    if (titulo.length < 5) {
        alert("O título precisa ter pelo menos 5 caracteres!");
        return;
    }

    // Validar prioridade
    if (prioridade < 1 || prioridade > 3) {
        alert("A prioridade deve ser entre 1 e 3!");
        return;
    }

    // Verificar código duplicado
    if (tarefas.some(t => t.codigo === codigo)) {
        alert("Esse código já está cadastrado!");
        return;
    }

    const tarefa = {
        codigo: codigo,
        titulo: titulo,
        prioridade: prioridade,
        concluida: false
    };

    tarefas.push(tarefa);

    salvar();
    mostrarTarefas();

    formulario.reset();

    alert("Tarefa cadastrada com sucesso!");
});

// Listar tarefas
function mostrarTarefas() {

    lista.innerHTML = "";

    const termo = pesquisa.value.toLowerCase();

    const filtradas = tarefas.filter(t =>
        t.codigo.toLowerCase().includes(termo) ||
        t.titulo.toLowerCase().includes(termo)
    );

    if (filtradas.length === 0) {

        lista.innerHTML = `
            <tr>
                <td colspan="5" class="vazio">
                    Nenhuma tarefa encontrada.
                </td>
            </tr>
        `;
    }

    filtradas.forEach(tarefa => {

        const linha = document.createElement("tr");

        let nomePrioridade = "";
        let classePrioridade = "";

        if (tarefa.prioridade === 1) {
            nomePrioridade = "Alta";
            classePrioridade = "alta";
        } else if (tarefa.prioridade === 2) {
            nomePrioridade = "Média";
            classePrioridade = "media";
        } else {
            nomePrioridade = "Baixa";
            classePrioridade = "baixa";
        }

        const status = tarefa.concluida
            ? "Concluída"
            : "Pendente";

        const classeStatus = tarefa.concluida
            ? "concluida"
            : "";

        linha.innerHTML = `
            <td>${escapar(tarefa.codigo)}</td>

            <td>${escapar(tarefa.titulo)}</td>

            <td>
                <span class="prioridade ${classePrioridade}">
                    ${nomePrioridade}
                </span>
            </td>

            <td>
                <span class="status ${classeStatus}">
                    ${status}
                </span>
            </td>

            <td>
                <div class="acoes">

                    <button class="concluir"
                        data-acao="concluir"
                        data-codigo="${escapar(tarefa.codigo)}">
                        ${tarefa.concluida ? "Desfazer" : "Concluir"}
                    </button>

                    <button class="alterar"
                        data-acao="alterar"
                        data-codigo="${escapar(tarefa.codigo)}">
                        Prioridade
                    </button>

                    <button class="excluir"
                        data-acao="excluir"
                        data-codigo="${escapar(tarefa.codigo)}">
                        Excluir
                    </button>

                </div>
            </td>
        `;

        lista.appendChild(linha);
    });

    document.getElementById("total").textContent =
        `Total de tarefas: ${tarefas.length}`;
}

// Proteger os textos exibidos
function escapar(texto) {
    return String(texto).replace(/[&<>"']/g, c => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[c]);
}

// Executar ações dos botões
lista.addEventListener("click", function(event) {

    const botao = event.target.closest("button");

    if (!botao) return;

    const codigo = botao.dataset.codigo;
    const acao = botao.dataset.acao;

    const tarefa = tarefas.find(t => t.codigo === codigo);

    if (!tarefa) return;

    // Marcar como concluída ou desfazer
    if (acao === "concluir") {

        tarefa.concluida = !tarefa.concluida;

        salvar();
        mostrarTarefas();

    }

    // Alterar prioridade
    else if (acao === "alterar") {

        const novaPrioridade = prompt(
            "Digite a nova prioridade:\n\n1 - Alta\n2 - Média\n3 - Baixa",
            tarefa.prioridade
        );

        if (novaPrioridade === null || novaPrioridade.trim() === "") {
            return;
        }

        const valor = Number(novaPrioridade);

        if (!Number.isInteger(valor) || valor < 1 || valor > 3) {
            alert("Prioridade inválida! Escolha entre 1 e 3.");
            return;
        }

        tarefa.prioridade = valor;

        salvar();
        mostrarTarefas();

        alert("Prioridade alterada com sucesso!");
    }

    // Excluir tarefa
    else if (acao === "excluir") {

        if (confirm("Deseja excluir esta tarefa?")) {

            tarefas = tarefas.filter(t => t.codigo !== codigo);

            salvar();
            mostrarTarefas();
        }
    }
});

// Pesquisar tarefas
pesquisa.addEventListener("input", mostrarTarefas);

// Carregar tarefas ao abrir a página
mostrarTarefas();
