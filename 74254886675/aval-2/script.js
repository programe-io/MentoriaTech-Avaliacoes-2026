
// Recupera as tarefas salvas no navegador
let tarefas = JSON.parse(
    localStorage.getItem("tarefas")
) || [];

let codigoEdicao = null;

// Seleciona os elementos do HTML
const form = document.getElementById("formTarefa");
const titulo = document.getElementById("titulo");
const prioridade = document.getElementById("prioridade");
const lista = document.getElementById("listaTarefas");
const botao = document.getElementById("btnCadastrar");

// Salva as tarefas no navegador
function salvarTarefas() {

    localStorage.setItem(
        "tarefas",
        JSON.stringify(tarefas)
    );

}

// Exibe as tarefas na tabela
function mostrarTarefas() {

    lista.innerHTML = "";

    if (tarefas.length === 0) {

        lista.innerHTML = `
            <tr>
                <td colspan="5">
                    Nenhuma tarefa cadastrada.
                </td>
            </tr>
        `;

        return;
    }

    tarefas.forEach((tarefa) => {

        const linha = document.createElement("tr");

        // Código
        const codigo = document.createElement("td");
        codigo.textContent = tarefa.codigo;

        // Título
        const nome = document.createElement("td");
        nome.textContent = tarefa.titulo;

        if (tarefa.status === "Concluída") {
            nome.classList.add("concluida");
        }

        // Prioridade
        const nivel = document.createElement("td");
        nivel.textContent = tarefa.prioridade;

        if (tarefa.prioridade === "Baixa") {
            nivel.className = "baixa";
        } else if (tarefa.prioridade === "Média") {
            nivel.className = "media";
        } else {
            nivel.className = "alta";
        }

        // Status
        const status = document.createElement("td");
        status.textContent = tarefa.status;

        // Ações
        const acoes = document.createElement("td");

        const editar = document.createElement("button");
        editar.textContent = "Editar";
        editar.className = "editar";

        editar.onclick = () => {
            editarTarefa(tarefa.codigo);
        };

        const concluir = document.createElement("button");

        concluir.textContent =
            tarefa.status === "Concluída"
                ? "Reabrir"
                : "Concluir";

        concluir.className = "concluir";

        concluir.onclick = () => {
            alterarStatus(tarefa.codigo);
        };

        const excluir = document.createElement("button");
        excluir.textContent = "Excluir";
        excluir.className = "excluir";

        excluir.onclick = () => {
            excluirTarefa(tarefa.codigo);
        };

        acoes.appendChild(editar);
        acoes.appendChild(concluir);
        acoes.appendChild(excluir);

        // Adiciona os elementos à linha
        linha.appendChild(codigo);
        linha.appendChild(nome);
        linha.appendChild(nivel);
        linha.appendChild(status);
        linha.appendChild(acoes);

        lista.appendChild(linha);

    });

}

// Cadastrar ou atualizar tarefa
form.addEventListener("submit", function(event) {

    event.preventDefault();

    const nome = titulo.value.trim();
    const nivel = prioridade.value;

    if (!nome || !nivel) {

        alert("Preencha todos os campos!");

        return;
    }

    if (codigoEdicao !== null) {

        const tarefa = tarefas.find(
            t => t.codigo === codigoEdicao
        );

        tarefa.titulo = nome;
        tarefa.prioridade = nivel;

        codigoEdicao = null;

        botao.textContent = "Cadastrar Tarefa";

        alert("Tarefa atualizada com sucesso!");

    } else {

        const novaTarefa = {

            codigo: Date.now(),
            titulo: nome,
            prioridade: nivel,
            status: "Pendente"

        };

        tarefas.push(novaTarefa);

        alert("Tarefa cadastrada com sucesso!");

    }

    salvarTarefas();
    mostrarTarefas();

    form.reset();

});

// Editar tarefa
function editarTarefa(codigo) {

    const tarefa = tarefas.find(
        t => t.codigo === codigo
    );

    titulo.value = tarefa.titulo;
    prioridade.value = tarefa.prioridade;

    codigoEdicao = codigo;

    botao.textContent = "Salvar Alterações";

    titulo.focus();

}

// Alterar status da tarefa
function alterarStatus(codigo) {

    const tarefa = tarefas.find(
        t => t.codigo === codigo
    );

    tarefa.status =
        tarefa.status === "Pendente"
            ? "Concluída"
            : "Pendente";

    salvarTarefas();
    mostrarTarefas();

}

// Excluir tarefa
function excluirTarefa(codigo) {

    const confirmar = confirm(
        "Deseja realmente excluir esta tarefa?"
    );

    if (confirmar) {

        tarefas = tarefas.filter(
            t => t.codigo !== codigo
        );

        salvarTarefas();
        mostrarTarefas();

    }

}

// Carrega as tarefas ao abrir o site
mostrarTarefas();
