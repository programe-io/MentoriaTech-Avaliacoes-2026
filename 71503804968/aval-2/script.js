
let tarefas = [];


// CADASTRAR NOVA TAREFA
function cadastrarTarefa() {

    let codigo = Number(document.getElementById("codigo").value);

    let titulo = document.getElementById("titulo").value.trim();

    let prioridade = Number(document.getElementById("prioridade").value);

    // Verificar campos vazios
    if (
        document.getElementById("codigo").value === "" ||
        titulo === "" ||
        document.getElementById("prioridade").value === ""
    ) {
        alert("Preencha todos os campos!");
        return;
    }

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

    // Verificar código duplicado
    let existe = tarefas.find(t => t.codigo === codigo);

    if (existe) {
        alert("Já existe uma tarefa com esse código!");
        return;
    }

    // Criar objeto da tarefa
    let tarefa = {
        codigo: codigo,
        titulo: titulo,
        prioridade: prioridade,
        status: false
    };

    tarefas.push(tarefa);

    alert("Tarefa cadastrada com sucesso!");

    limparCampos();

    listarTarefas();
}


// LISTAR TAREFAS
function listarTarefas() {

    let tabela = document.getElementById("listaTarefas");

    tabela.innerHTML = "";

    tarefas.forEach(tarefa => {

        let status = tarefa.status
            ? "Concluída"
            : "Pendente";

        let classeStatus = tarefa.status
            ? "concluida"
            : "pendente";

        let prioridadeTexto = "";

        let classePrioridade = "";

        if (tarefa.prioridade === 1) {
            prioridadeTexto = "1 - Alta";
            classePrioridade = "prioridade-alta";
        } else if (tarefa.prioridade === 2) {
            prioridadeTexto = "2 - Média";
            classePrioridade = "prioridade-media";
        } else {
            prioridadeTexto = "3 - Baixa";
            classePrioridade = "prioridade-baixa";
        }

        tabela.innerHTML += `
            <tr>
                <td>${tarefa.codigo}</td>
                <td>${tarefa.titulo}</td>
                <td class="${classePrioridade}">
                    ${prioridadeTexto}
                </td>
                <td class="${classeStatus}">
                    ${status}
                </td>
            </tr>
        `;

    });

}


// MARCAR TAREFA COMO CONCLUÍDA
function concluirTarefa() {

    let codigo = document.getElementById("codigoConcluir").value;

    if (codigo === "") {
        alert("Digite o código da tarefa!");
        return;
    }

    let tarefa = tarefas.find(t => t.codigo === Number(codigo));

    if (tarefa) {

        if (tarefa.status) {
            alert("Essa tarefa já está concluída!");
            return;
        }

        tarefa.status = true;

        alert("Tarefa marcada como concluída!");

        listarTarefas();

        document.getElementById("codigoConcluir").value = "";

    } else {

        alert("Tarefa não encontrada!");

    }

}


// ALTERAR PRIORIDADE
function alterarPrioridade() {

    let codigo = document.getElementById("codigoAlterar").value;

    let novaPrioridade = document.getElementById("novaPrioridade").value;

    if (codigo === "" || novaPrioridade === "") {
        alert("Informe o código e a nova prioridade!");
        return;
    }

    novaPrioridade = Number(novaPrioridade);

    // Validar prioridade
    if (novaPrioridade < 1 || novaPrioridade > 3) {
        alert("A prioridade deve ser entre 1 e 3!");
        return;
    }

    let tarefa = tarefas.find(t => t.codigo === Number(codigo));

    if (tarefa) {

        tarefa.prioridade = novaPrioridade;

        alert("Prioridade alterada com sucesso!");

        listarTarefas();

        document.getElementById("codigoAlterar").value = "";
        document.getElementById("novaPrioridade").value = "";

    } else {

        alert("Tarefa não encontrada!");

    }

}


// LIMPAR CAMPOS
function limparCampos() {

    document.getElementById("codigo").value = "";
    document.getElementById("titulo").value = "";
    document.getElementById("prioridade").value = "";

}
