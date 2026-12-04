
// =====================================
// 1. ARMAZENAMENTO DAS TAREFAS
// =====================================

let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];

let proximoCodigo = Number(localStorage.getItem("proximoCodigo")) || 1;


// =====================================
// 2. SALVAR DADOS
// =====================================

function salvarDados() {
    localStorage.setItem("tarefas", JSON.stringify(tarefas));
    localStorage.setItem("proximoCodigo", proximoCodigo);
}


// =====================================
// 3. VALIDAR DADOS DA TAREFA
// =====================================

function validarDadosDaTarefa(titulo, prioridade) {

    if (!titulo || titulo.trim().length < 5) {
        throw new Error("O título precisa ter no mínimo 5 caracteres!");
    }

    if (![1, 2, 3].includes(Number(prioridade))) {
        throw new Error("A prioridade deve ser 1, 2 ou 3!");
    }

}


// =====================================
// 4. CADASTRAR TAREFA
// =====================================

function cadastrarTarefa(titulo, prioridade) {

    validarDadosDaTarefa(titulo, prioridade);

    const tarefa = {
        codigo: proximoCodigo++,
        titulo: titulo.trim(),
        prioridade: Number(prioridade),
        status: true
    };

    tarefas.push(tarefa);

    salvarDados();

    listarTarefas();

    return tarefa;
}


// =====================================
// 5. LISTAR TAREFAS
// =====================================

function listarTarefas() {

    const lista = document.getElementById("listaTarefas");

    lista.innerHTML = "";

    if (tarefas.length === 0) {
        lista.innerHTML =
            '<p class="vazio">Nenhuma tarefa cadastrada.</p>';
    }

    tarefas.forEach(function(tarefa) {

        const elemento = document.createElement("div");

        elemento.className = "tarefa";

        const titulo = document.createElement("h3");
        titulo.textContent = tarefa.titulo;

        const codigo = document.createElement("p");
        codigo.textContent = "Código: " + tarefa.codigo;

        const prioridade = document.createElement("p");

        const nomesPrioridade = {
            1: "Alta",
            2: "Média",
            3: "Baixa"
        };

        prioridade.textContent =
            "Prioridade: " + nomesPrioridade[tarefa.prioridade];

        const status = document.createElement("p");

        status.textContent = tarefa.status
            ? "Status: Em andamento"
            : "Status: Concluída";

        status.className = tarefa.status
            ? "status-pendente"
            : "status-concluida";

        elemento.appendChild(titulo);
        elemento.appendChild(codigo);
        elemento.appendChild(prioridade);
        elemento.appendChild(status);

        // Botão concluir

        if (tarefa.status) {

            const botaoConcluir = document.createElement("button");

            botaoConcluir.textContent = "Concluir";

            botaoConcluir.className = "concluir";

            botaoConcluir.onclick = function() {
                concluirTarefa(tarefa.codigo);
            };

            elemento.appendChild(botaoConcluir);
        }

        // Botão alterar prioridade

        const botaoAlterar = document.createElement("button");

        botaoAlterar.textContent = "Alterar prioridade";

        botaoAlterar.className = "alterar";

        botaoAlterar.onclick = function() {
            alterarPrioridadePeloBotao(tarefa.codigo);
        };

        elemento.appendChild(botaoAlterar);

        // Botão excluir

        const botaoExcluir = document.createElement("button");

        botaoExcluir.textContent = "Excluir";

        botaoExcluir.className = "excluir";

        botaoExcluir.onclick = function() {
            excluirTarefa(tarefa.codigo);
        };

        elemento.appendChild(botaoExcluir);

        lista.appendChild(elemento);

    });

    atualizarEstatisticas();

    return tarefas;
}


// =====================================
// 6. BUSCAR TAREFA COM FIND
// =====================================

function buscarTarefa(codigo) {

    const tarefa = tarefas.find(function(item) {
        return item.codigo === Number(codigo);
    });

    if (!tarefa) {
        throw new Error("Tarefa não encontrada!");
    }

    return tarefa;
}


// =====================================
// 7. BUSCAR PELO CÓDIGO NA TELA
// =====================================

function buscarPorCodigo() {

    const codigo = document.getElementById("codigoBusca").value;

    try {

        if (!codigo || Number(codigo) <= 0) {
            throw new Error("Digite um código válido!");
        }

        const tarefa = buscarTarefa(codigo);

        const lista = document.getElementById("listaTarefas");

        lista.innerHTML = "";

        const elemento = document.createElement("div");

        elemento.className = "tarefa";

        const titulo = document.createElement("h3");
        titulo.textContent = tarefa.titulo;

        const codigoTexto = document.createElement("p");
        codigoTexto.textContent = "Código: " + tarefa.codigo;

        const prioridade = document.createElement("p");
        prioridade.textContent = "Prioridade: " + tarefa.prioridade;

        const status = document.createElement("p");
        status.textContent = tarefa.status
            ? "Em andamento"
            : "Concluída";

        elemento.appendChild(titulo);
        elemento.appendChild(codigoTexto);
        elemento.appendChild(prioridade);
        elemento.appendChild(status);

        lista.appendChild(elemento);

    } catch (erro) {

        alert(erro.message);

    }
}


// =====================================
// 8. CONCLUIR TAREFA
// =====================================

function concluirTarefa(codigo) {

    try {

        const tarefa = buscarTarefa(codigo);

        if (!tarefa.status) {
            throw new Error("Essa tarefa já foi concluída!");
        }

        tarefa.status = false;

        salvarDados();

        listarTarefas();

        alert("Tarefa concluída com sucesso!");

    } catch (erro) {

        alert(erro.message);

    }

}


// =====================================
// 9. ALTERAR PRIORIDADE
// =====================================

function alterarPrioridade(codigo, novaPrioridade) {

    const tarefa = buscarTarefa(codigo);

    validarDadosDaTarefa(
        tarefa.titulo,
        novaPrioridade
    );

    tarefa.prioridade = Number(novaPrioridade);

    salvarDados();

    listarTarefas();

    return tarefa;

}


// =====================================
// 10. ALTERAR PRIORIDADE PELO BOTÃO
// =====================================

function alterarPrioridadePeloBotao(codigo) {

    const novaPrioridade = prompt(
        "Digite a nova prioridade:\n1 - Alta\n2 - Média\n3 - Baixa"
    );

    if (novaPrioridade === null) {
        return;
    }

    try {

        alterarPrioridade(codigo, novaPrioridade);

        alert("Prioridade alterada com sucesso!");

    } catch (erro) {

        alert(erro.message);

    }

}


// =====================================
// 11. EXCLUIR TAREFA
// =====================================

function excluirTarefa(codigo) {

    try {

        buscarTarefa(codigo);

        const confirmar = confirm(
            "Deseja realmente excluir esta tarefa?"
        );

        if (!confirmar) {
            return;
        }

        tarefas = tarefas.filter(function(tarefa) {
            return tarefa.codigo !== Number(codigo);
        });

        salvarDados();

        listarTarefas();

        alert("Tarefa excluída com sucesso!");

    } catch (erro) {

        alert(erro.message);

    }

}


// =====================================
// 12. ATUALIZAR ESTATÍSTICAS
// =====================================

function atualizarEstatisticas() {

    const total = tarefas.length;

    const concluidas = tarefas.filter(function(tarefa) {
        return tarefa.status === false;
    }).length;

    const andamento = tarefas.filter(function(tarefa) {
        return tarefa.status === true;
    }).length;

    document.getElementById("total").textContent = total;

    document.getElementById("concluidas").textContent = concluidas;

    document.getElementById("andamento").textContent = andamento;

}


// =====================================
// 13. EVENTO DE CADASTRO
// =====================================

document.getElementById("formTarefa").addEventListener(
    "submit",
    function(event) {

        event.preventDefault();

        const titulo = document.getElementById("titulo").value;

        const prioridade = document.getElementById("prioridade").value;

        const mensagem = document.getElementById("mensagem");

        try {

            const tarefa = cadastrarTarefa(titulo, prioridade);

            mensagem.style.color = "green";

            mensagem.textContent =
                "Tarefa cadastrada! Código: " + tarefa.codigo;

            document.getElementById("formTarefa").reset();

        } catch (erro) {

            mensagem.style.color = "red";

            mensagem.textContent = erro.message;

        }

    }
);


// =====================================
// 14. INICIALIZAR SISTEMA
// =====================================

listarTarefas();
