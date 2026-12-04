
// Array que armazena todas as tarefas
const tarefas = [];

// Gerador automático de códigos
let proximoCodigo = 0;


// 1. VALIDAR DADOS DA TAREFA
function validarDadosDaTarefa(titulo, prioridade) {

    if (titulo.trim().length < 5) {
        throw new Error(
            "O título deve possuir no mínimo 5 caracteres."
        );
    }

    if (prioridade < 1 || prioridade > 3 ||
        !Number.isInteger(prioridade)) {

        throw new Error(
            "A prioridade deve estar entre 1 e 3."
        );
    }
}


// 2. CADASTRAR TAREFA
function cadastrarTarefa(titulo, prioridade) {

    validarDadosDaTarefa(titulo, prioridade);

    proximoCodigo++;

    const tarefa = {
        codigo: proximoCodigo,
        titulo: titulo.trim(),
        prioridade: prioridade,
        status: true
    };

    tarefas.push(tarefa);

    return tarefa;
}


// 3. LISTAR TAREFAS
function listarTarefas() {
    return tarefas;
}


// 4. BUSCAR TAREFA PELO CÓDIGO
function buscarTarefa(codigo) {

    const tarefa = tarefas.find(
        tarefa => tarefa.codigo === codigo
    );

    if (!tarefa) {
        throw new Error(
            "Tarefa não encontrada!"
        );
    }

    return tarefa;
}


// 5. CONCLUIR TAREFA
function concluirTarefa(codigo) {

    const tarefa = buscarTarefa(codigo);

    if (tarefa.status === false) {
        throw new Error(
            "Esta tarefa já foi concluída."
        );
    }

    tarefa.status = false;

    return tarefa;
}


// 6. ALTERAR PRIORIDADE
function alterarPrioridade(codigo, novaPrioridade) {

    const tarefa = buscarTarefa(codigo);

    validarDadosDaTarefa(
        tarefa.titulo,
        novaPrioridade
    );

    tarefa.prioridade = novaPrioridade;

    return tarefa;
}


// 7. MOSTRAR MENSAGENS
function mostrarMensagem(texto, tipo) {

    const mensagem = document.getElementById("mensagem");

    mensagem.textContent = texto;
    mensagem.className = tipo;
}


// 8. EXIBIR TAREFAS NA TELA
function exibirTarefas() {

    const lista = document.getElementById("listaTarefas");

    const total = document.getElementById("totalTarefas");

    lista.innerHTML = "";

    total.textContent = `${tarefas.length} tarefa(s)`;

    if (tarefas.length === 0) {

        lista.innerHTML = `
            <p class="vazio">
                Nenhuma tarefa cadastrada.
            </p>
        `;

        return;
    }

    tarefas.forEach(tarefa => {

        const elemento = document.createElement("div");

        elemento.className = tarefa.status
            ? "tarefa"
            : "tarefa concluida";

        const titulo = document.createElement("h3");
        titulo.textContent = tarefa.titulo;

        const codigo = document.createElement("p");
        codigo.textContent = `Código: ${tarefa.codigo}`;

        const prioridade = document.createElement("p");

        const prioridades = {
            1: "Alta",
            2: "Média",
            3: "Baixa"
        };

        prioridade.textContent =
            `Prioridade: ${prioridades[tarefa.prioridade]}`;

        const status = document.createElement("p");

        status.textContent = tarefa.status
            ? "Status: Em andamento"
            : "Status: Concluída";

        const acoes = document.createElement("div");
        acoes.className = "acoes";

        if (tarefa.status) {

            const btnConcluir = document.createElement("button");

            btnConcluir.textContent = "Concluir";
            btnConcluir.className = "btn-concluir";

            btnConcluir.addEventListener("click", () => {

                try {
                    concluirTarefa(tarefa.codigo);

                    mostrarMensagem(
                        "Tarefa concluída com sucesso!",
                        "sucesso"
                    );

                    exibirTarefas();

                } catch (erro) {

                    mostrarMensagem(erro.message, "erro");
                }

            });

            acoes.appendChild(btnConcluir);
        }

        const btnAlterar = document.createElement("button");

        btnAlterar.textContent = "Alterar prioridade";
        btnAlterar.className = "btn-alterar";

        btnAlterar.addEventListener("click", () => {

            const novaPrioridade = Number(
                prompt(
                    "Digite a nova prioridade:\n1 - Alta\n2 - Média\n3 - Baixa"
                )
            );

            if (novaPrioridade === 0 ||
                !Number.isInteger(novaPrioridade)) {
                return;
            }

            try {

                alterarPrioridade(
                    tarefa.codigo,
                    novaPrioridade
                );

                mostrarMensagem(
                    "Prioridade alterada com sucesso!",
                    "sucesso"
                );

                exibirTarefas();

            } catch (erro) {

                mostrarMensagem(erro.message, "erro");
            }

        });

        acoes.appendChild(btnAlterar);

        elemento.append(
            titulo,
            codigo,
            prioridade,
            status,
            acoes
        );

        lista.appendChild(elemento);

    });
}


// 9. EVENTO DE CADASTRO
const form = document.getElementById("formTarefa");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const titulo = document.getElementById("titulo").value;

    const prioridade = Number(
        document.getElementById("prioridade").value
    );

    try {

        cadastrarTarefa(titulo, prioridade);

        mostrarMensagem(
            "Tarefa cadastrada com sucesso!",
            "sucesso"
        );

        form.reset();

        exibirTarefas();

    } catch (erro) {

        mostrarMensagem(erro.message, "erro");
    }

});


// 10. EVENTO DE BUSCA
document.getElementById("btnBuscar")
    .addEventListener("click", function() {

        const codigo = Number(
            document.getElementById("codigoBusca").value
        );

        const resultado = document.getElementById(
            "resultadoBusca"
        );

        resultado.innerHTML = "";

        try {

            if (!Number.isInteger(codigo) || codigo < 1) {
                throw new Error("Informe um código válido.");
            }

            const tarefa = buscarTarefa(codigo);

            const elemento = document.createElement("div");
            elemento.className = "tarefa";

            const titulo = document.createElement("h3");
            titulo.textContent = tarefa.titulo;

            const detalhes = document.createElement("p");
            detalhes.textContent =
                `Código: ${tarefa.codigo} | Prioridade: ${tarefa.prioridade} | ${
                    tarefa.status ? "Em andamento" : "Concluída"
                }`;

            elemento.append(titulo, detalhes);

            resultado.appendChild(elemento);

        } catch (erro) {

            const mensagem = document.createElement("p");
            mensagem.className = "erro";
            mensagem.textContent = erro.message;

            resultado.appendChild(mensagem);
        }

    });


// Inicialização da listagem
exibirTarefas();
