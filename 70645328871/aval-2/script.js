
// Array para armazenar as tarefas
let tarefas = [];

// Gerador de códigos
let geradorDeCodigo = 1;


// Função para validar os dados
function validarDadosDaTarefa(titulo, prioridade) {

    if (titulo.trim().length < 5) {
        throw new Error("O título deve ter no mínimo 5 caracteres!");
    }

    if (prioridade < 1 || prioridade > 3 ||
        !Number.isInteger(prioridade)) {
        throw new Error("A prioridade deve ser entre 1 e 3!");
    }

    return true;
}


// Função para cadastrar tarefa
function cadastrarTarefa(titulo, prioridade) {

    try {

        validarDadosDaTarefa(titulo, prioridade);

        let tarefa = {
            codigo: geradorDeCodigo++,
            titulo: titulo,
            prioridade: prioridade,
            status: false
        };

        tarefas.push(tarefa);

        alert("Tarefa cadastrada com sucesso!");

        listarTarefas();

    } catch (erro) {

        alert(erro.message);

    }
}


// Função para listar tarefas
function listarTarefas() {

    let lista = document.getElementById("listaTarefas");

    lista.innerHTML = "";

    tarefas.forEach((tarefa, index) => {

        lista.innerHTML += `
            <tr>
                <td>${tarefa.codigo}</td>

                <td>${tarefa.titulo}</td>

                <td>${tarefa.prioridade}</td>

                <td class="${tarefa.status ? 'concluida' : 'pendente'}">
                    ${tarefa.status ? 'Concluída' : 'Pendente'}
                </td>

                <td>
                    <button class="concluir"
                        onclick="concluirTarefa(${tarefa.codigo})">
                        Concluir
                    </button>

                    <button class="alterar"
                        onclick="alterarPrioridade(${tarefa.codigo})">
                        Alterar Prioridade
                    </button>
                </td>
            </tr>
        `;

    });

}


// Função para buscar tarefa pelo código
function buscarTarefa(codigo) {

    return tarefas.find(tarefa => tarefa.codigo === codigo);

}


// Função para concluir tarefa
function concluirTarefa(codigo) {

    let tarefa = buscarTarefa(codigo);

    if (!tarefa) {
        alert("Tarefa não encontrada!");
        return;
    }

    tarefa.status = true;

    alert("Tarefa concluída com sucesso!");

    listarTarefas();

}


// Função para alterar prioridade
function alterarPrioridade(codigo) {

    let tarefa = buscarTarefa(codigo);

    if (!tarefa) {
        alert("Tarefa não encontrada!");
        return;
    }

    let novaPrioridade = Number(
        prompt("Digite a nova prioridade:\n1 - Alta\n2 - Média\n3 - Baixa")
    );

    try {

        validarDadosDaTarefa(tarefa.titulo, novaPrioridade);

        tarefa.prioridade = novaPrioridade;

        alert("Prioridade alterada com sucesso!");

        listarTarefas();

    } catch (erro) {

        alert(erro.message);

    }

}


// Receber dados do formulário
document.getElementById("formTarefa").addEventListener("submit", function(event) {

    event.preventDefault();

    let titulo = document.getElementById("titulo").value;

    let prioridade = Number(
        document.getElementById("prioridade").value
    );

    cadastrarTarefa(titulo, prioridade);

    document.getElementById("formTarefa").reset();

});
