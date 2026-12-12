
let tarefas = [];

function cadastrar() {

    let codigo = document.getElementById("codigo").value;
    let titulo = document.getElementById("titulo").value;
    let prioridade = Number(document.getElementById("prioridade").value);

    if (codigo == "" || titulo.length < 5 || prioridade < 1 || prioridade > 3) {
        alert("Preencha os campos corretamente!");
        return;
    }

    let existe = tarefas.find(t => t.codigo == codigo);

    if (existe) {
        alert("Código já cadastrado!");
        return;
    }

    tarefas.push({
        codigo,
        titulo,
        prioridade,
        concluida: false
    });

    alert("Tarefa cadastrada!");

    listar();
}

function listar() {

    let lista = document.getElementById("lista");

    lista.innerHTML = "";

    for (let tarefa of tarefas) {

        lista.innerHTML += `
            <div class="tarefa">
                Código: ${tarefa.codigo}<br>
                Título: ${tarefa.titulo}<br>
                Prioridade: ${tarefa.prioridade}<br>
                Status: ${tarefa.concluida ? "Concluída" : "Pendente"}
            </div>
        `;
    }
}

function concluir() {

    let codigo = document.getElementById("codigoAlterar").value;

    let tarefa = tarefas.find(t => t.codigo == codigo);

    if (tarefa) {
        tarefa.concluida = true;
        alert("Tarefa concluída!");
        listar();
    } else {
        alert("Tarefa não encontrada!");
    }
}

function alterarPrioridade() {

    let codigo = document.getElementById("codigoAlterar").value;
    let prioridade = Number(document.getElementById("novaPrioridade").value);

    let tarefa = tarefas.find(t => t.codigo == codigo);

    if (tarefa && prioridade >= 1 && prioridade <= 3 &&
        document.getElementById("novaPrioridade").value != "") {

        tarefa.prioridade = prioridade;

        alert("Prioridade alterada!");

        listar();

    } else {
        alert("Tarefa não encontrada ou prioridade inválida!");
    }
}
