
let tarefas = [];

function validarTarefa(descricao, prioridade){
    if(descricao.length < 5){
        throw new Error("Descrição deve ter no mínimo cinco caracteres");
    }

    if(prioridade === ""){
        throw new Error("Selecione uma prioridade");
    }
}

function cadastrarTarefa(descricao, prioridade){
    validarTarefa(descricao, prioridade);

    let novaTarefa = {
        "codigo": tarefas.length + 1,
        "descricao": descricao,
        "prioridade": prioridade,
        "status": "Pendente"
    }

    tarefas.push(novaTarefa);
}

function listarTarefas(){
    let lista = document.getElementById("listaTarefas");

    lista.innerHTML = "";

    tarefas.forEach(tarefa => {
        lista.innerHTML += `
            <div class="tarefa">
                <strong>Código:</strong> ${tarefa.codigo}<br>
                <strong>Descrição:</strong> ${tarefa.descricao}<br>
                <strong>Prioridade:</strong> ${tarefa.prioridade}<br>
                <strong>Status:</strong>
                <span class="${tarefa.status === 'Concluída' ? 'concluida' : 'pendente'}">
                    ${tarefa.status}
                </span>
            </div>
        `;
    });
}

function atualizarStatus(codigoTarefa, novoStatus){

    if(novoStatus !== "Pendente" && novoStatus !== "Concluída"){
        throw new Error("Status inválido");
    }

    const tarefa = tarefas.find(tar => tar.codigo === codigoTarefa);

    if(tarefa){
        tarefa.status = novoStatus;
    }
    else{
        throw new Error("Tarefa não encontrada");
    }
}

// Funções para conectar o HTML ao JavaScript

function adicionarTarefa(){
    try {
        let descricao = document.getElementById("descricao").value;
        let prioridade = document.getElementById("prioridade").value;

        cadastrarTarefa(descricao, prioridade);

        listarTarefas();

        document.getElementById("mensagem").innerText = "Tarefa cadastrada com sucesso!";

    } catch(erro) {
        document.getElementById("mensagem").innerText = erro.message;
    }
}

function alterarStatus(){
    try {
        let codigo = Number(document.getElementById("codigoStatus").value);
        let status = document.getElementById("novoStatus").value;

        atualizarStatus(codigo, status);

        listarTarefas();

        document.getElementById("mensagem").innerText = "Status atualizado com sucesso!";

    } catch(erro) {
        document.getElementById("mensagem").innerText = erro.message;
    }
}

// Cadastro inicial das tarefas

cadastrarTarefa("Estudar JavaScript", "Alta");
cadastrarTarefa("Organizar os estudos", "Média");
cadastrarTarefa("Ler um livro", "Baixa");

listarTarefas();
