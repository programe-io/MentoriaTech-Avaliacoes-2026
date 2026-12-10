
// Array para armazenar as tarefas

let tarefas = [];


// Gerador automático de códigos

let geradorCodigo = 0;


// 1. Função para validar os dados da tarefa

function validarDadosDaTarefa(titulo, prioridade) {

    if (titulo.trim().length < 5) {

        throw new Error(
            "O título deve ter no mínimo cinco caracteres."
        );

    }

    if (prioridade < 1 || prioridade > 3 ||
        !Number.isInteger(prioridade)) {

        throw new Error(
            "A prioridade deve estar entre 1 e 3."
        );

    }

}


// 2. Função para cadastrar tarefa

function cadastrarTarefa(titulo, prioridade) {

    validarDadosDaTarefa(titulo, prioridade);

    geradorCodigo++;

    let novaTarefa = {

        codigo: geradorCodigo,

        titulo: titulo.trim(),

        prioridade: prioridade,

        status: true

    };

    tarefas.push(novaTarefa);

    listarTarefas();

    mostrarMensagem(
        "Tarefa cadastrada com sucesso!",
        "sucesso"
    );

}


// 3. Função para listar tarefas

function listarTarefas() {

    const lista = document.getElementById("listaTarefas");

    lista.innerHTML = "";

    tarefas.forEach(function(tarefa) {

        const linha = document.createElement("tr");

        const codigo = document.createElement("td");
        codigo.textContent = tarefa.codigo;

        const titulo = document.createElement("td");
        titulo.textContent = tarefa.titulo;

        const prioridade = document.createElement("td");

        if (tarefa.prioridade === 1) {

            prioridade.textContent = "Alta";
            prioridade.className = "alta";

        } else if (tarefa.prioridade === 2) {

            prioridade.textContent = "Média";
            prioridade.className = "media";

        } else {

            prioridade.textContent = "Baixa";
            prioridade.className = "baixa";

        }

        const status = document.createElement("td");

        if (tarefa.status === true) {

            status.textContent = "Em andamento";
            status.className = "pendente";

        } else {

            status.textContent = "Concluída";
            status.className = "concluida";

        }

        const acao = document.createElement("td");

        if (tarefa.status === true) {

            const botao = document.createElement("button");

            botao.textContent = "Concluir";

            botao.onclick = function() {

                try {

                    concluirTarefa(tarefa.codigo);

                } catch (erro) {

                    mostrarMensagem(erro.message, "erro");

                }

            };

            acao.appendChild(botao);

        }

        linha.appendChild(codigo);
        linha.appendChild(titulo);
        linha.appendChild(prioridade);
        linha.appendChild(status);
        linha.appendChild(acao);

        lista.appendChild(linha);

    });

}


// 4. Função para buscar tarefa pelo código

function buscarTarefa(codigoTarefa) {

    const tarefa = tarefas.find(
        (tarefa) => tarefa.codigo === codigoTarefa
    );

    if (!tarefa) {

        throw new Error("Tarefa não encontrada.");

    }

    return tarefa;

}


// 5. Função para concluir tarefa

function concluirTarefa(codigoTarefa) {

    const tarefa = buscarTarefa(codigoTarefa);

    if (tarefa.status === false) {

        throw new Error(
            "Esta tarefa já está concluída."
        );

    }

    tarefa.status = false;

    listarTarefas();

    mostrarMensagem(
        "Tarefa concluída com sucesso!",
        "sucesso"
    );

}


// 6. Função para alterar prioridade

function alterarPrioridade(codigoTarefa, novaPrioridade) {

    const tarefa = buscarTarefa(codigoTarefa);

    validarDadosDaTarefa(
        tarefa.titulo,
        novaPrioridade
    );

    tarefa.prioridade = novaPrioridade;

    listarTarefas();

    mostrarMensagem(
        "Prioridade alterada com sucesso!",
        "sucesso"
    );

}


// Função para mostrar mensagens

function mostrarMensagem(texto, tipo) {

    const mensagem = document.getElementById("mensagem");

    mensagem.textContent = texto;

    mensagem.className = tipo;

}


// Evento do formulário de cadastro

document.getElementById("formTarefa").addEventListener(
    "submit",
    function(event) {

        event.preventDefault();

        try {

            const titulo = document.getElementById("titulo").value;

            const prioridade = Number(
                document.getElementById("prioridade").value
            );

            cadastrarTarefa(titulo, prioridade);

            document.getElementById("formTarefa").reset();

        } catch (erro) {

            mostrarMensagem(erro.message, "erro");

        }

    }
);


// Evento do formulário de alteração de prioridade

document.getElementById("formAlterar").addEventListener(
    "submit",
    function(event) {

        event.preventDefault();

        try {

            const codigo = Number(
                document.getElementById("codigo").value
            );

            const prioridade = Number(
                document.getElementById("novaPrioridade").value
            );

            if (!Number.isInteger(codigo) || codigo < 1) {

                throw new Error("Informe um código válido.");

            }

            alterarPrioridade(codigo, prioridade);

            document.getElementById("formAlterar").reset();

        } catch (erro) {

            mostrarMensagem(erro.message, "erro");

        }

    }
);
