
// Array principal que armazena as tarefas.
let tarefas = [];
let proximoCodigo = 1;

// Carrega as tarefas salvas no navegador.
function carregarTarefas() {
    try {
        const dadosSalvos = localStorage.getItem("gerenciadorTarefas");

        if (dadosSalvos) {
            const dados = JSON.parse(dadosSalvos);

            if (Array.isArray(dados.tarefas)) {
                tarefas = dados.tarefas;
            }

            if (Number.isInteger(dados.proximoCodigo)) {
                proximoCodigo = dados.proximoCodigo;
            }
        }
    } catch (erro) {
        console.error("Erro ao carregar tarefas:", erro);
    }
}

// Salva as tarefas no navegador.
function salvarTarefas() {
    try {
        localStorage.setItem("gerenciadorTarefas", JSON.stringify({
            tarefas: tarefas,
            proximoCodigo: proximoCodigo
        }));
    } catch (erro) {
        console.error("Erro ao salvar tarefas:", erro);
        mostrarMensagem("Não foi possível salvar as tarefas.", "erro");
    }
}

// Valida os dados da tarefa.
function validarDadosDaTarefa(titulo, prioridade) {
    if (titulo.trim().length < 5) {
        throw new Error("O título precisa ter pelo menos 5 caracteres.");
    }

    if (prioridade < 1 || prioridade > 3) {
        throw new Error("A prioridade deve ser entre 1 e 3.");
    }
}

// Cadastra uma nova tarefa.
function cadastrarTarefa(titulo, prioridade) {
    validarDadosDaTarefa(titulo, prioridade);

    const novaTarefa = {
        codigo: proximoCodigo,
        titulo: titulo.trim(),
        prioridade: Number(prioridade),
        status: false
    };

    tarefas.push(novaTarefa);
    proximoCodigo++;

    salvarTarefas();
    listarTarefas();
    atualizarResumo();

    return novaTarefa;
}

// Lista todas as tarefas.
function listarTarefas() {
    const lista = document.getElementById("listaTarefas");

    lista.innerHTML = "";

    if (tarefas.length === 0) {
        lista.innerHTML = `
            <div class="estado-vazio">
                <div class="icone-vazio">✓</div>
                <h3>Nenhuma tarefa cadastrada</h3>
                <p>Adicione sua primeira tarefa usando o formulário acima.</p>
            </div>
        `;
        return;
    }

    tarefas.forEach(function(tarefa) {

        const artigo = document.createElement("article");
        artigo.className = "tarefa";

        if (tarefa.status) {
            artigo.classList.add("concluida");
        }

        const prioridadeTexto = {
            1: "Alta",
            2: "Média",
            3: "Baixa"
        };

        artigo.innerHTML = `
            <div class="info-tarefa">
                <div class="linha-meta">
                    <span class="codigo">Tarefa #${tarefa.codigo}</span>

                    <span class="prioridade prioridade-${
                        tarefa.prioridade === 1 ? "alta" :
                        tarefa.prioridade === 2 ? "media" : "baixa"
                    }">
                        Prioridade ${tarefa.prioridade} - ${prioridadeTexto[tarefa.prioridade]}
                    </span>

                    <span class="status ${
                        tarefa.status ? "status-concluida" : "status-pendente"
                    }">
                        ${tarefa.status ? "Concluída" : "Pendente"}
                    </span>
                </div>

                <p class="nome-tarefa"></p>
            </div>

            <div class="acoes">
                <select class="seletor-prioridade" aria-label="Alterar prioridade">
                    <option value="1">Alta</option>
                    <option value="2">Média</option>
                    <option value="3">Baixa</option>
                </select>

                <button class="botao botao-acao botao-concluir"
                    type="button">
                    ${tarefa.status ? "Concluída" : "Concluir"}
                </button>
            </div>
        `;

        // Insere o título de forma segura.
        artigo.querySelector(".nome-tarefa").textContent = tarefa.titulo;

        const seletor = artigo.querySelector(".seletor-prioridade");
        seletor.value = tarefa.prioridade;

        seletor.addEventListener("change", function() {
            try {
                alterarPrioridade(tarefa.codigo, Number(seletor.value));
                mostrarMensagem("Prioridade alterada com sucesso!", "sucesso");
            } catch (erro) {
                mostrarMensagem(erro.message, "erro");
                listarTarefas();
            }
        });

        const botao = artigo.querySelector(".botao-concluir");

        botao.disabled = tarefa.status;

        botao.addEventListener("click", function() {
            try {
                concluirTarefa(tarefa.codigo);
                mostrarMensagem("Tarefa concluída com sucesso!", "sucesso");
            } catch (erro) {
                mostrarMensagem(erro.message, "erro");
            }
        });

        lista.appendChild(artigo);
    });
}

// Busca uma tarefa pelo código.
function buscarTarefa(codigo) {
    const tarefaEncontrada = tarefas.find(function(tarefa) {
        return tarefa.codigo === Number(codigo);
    });

    if (!tarefaEncontrada) {
        throw new Error("Tarefa não encontrada!");
    }

    return tarefaEncontrada;
}

// Conclui uma tarefa.
function concluirTarefa(codigo) {
    const tarefa = buscarTarefa(codigo);

    if (tarefa.status) {
        throw new Error("Essa tarefa já foi concluída!");
    }

    tarefa.status = true;

    salvarTarefas();
    listarTarefas();
    atualizarResumo();
}

// Altera a prioridade.
function alterarPrioridade(codigo, novaPrioridade) {
    const tarefa = buscarTarefa(codigo);

    validarDadosDaTarefa(tarefa.titulo, novaPrioridade);

    tarefa.prioridade = Number(novaPrioridade);

    salvarTarefas();
    listarTarefas();
    atualizarResumo();
}

// Atualiza os contadores.
function atualizarResumo() {
    document.getElementById("totalTarefas").textContent = tarefas.length;

    document.getElementById("totalPendentes").textContent =
        tarefas.filter(tarefa => !tarefa.status).length;

    document.getElementById("totalConcluidas").textContent =
        tarefas.filter(tarefa => tarefa.status).length;
}

// Exibe mensagens na tela.
function mostrarMensagem(texto, tipo) {
    const mensagem = document.getElementById("mensagem");

    mensagem.textContent = texto;
    mensagem.className = "mensagem " + tipo;
}

// Evento de cadastro.
document.getElementById("formTarefa").addEventListener("submit", function(evento) {
    evento.preventDefault();

    const titulo = document.getElementById("titulo").value;
    const prioridade = Number(document.getElementById("prioridade").value);

    try {
        cadastrarTarefa(titulo, prioridade);

        document.getElementById("formTarefa").reset();
        document.getElementById("prioridade").value = "2";

        mostrarMensagem("Tarefa cadastrada com sucesso!", "sucesso");

    } catch (erro) {
        mostrarMensagem(erro.message, "erro");
    }
});

// Evento de busca.
document.getElementById("botaoBuscar").addEventListener("click", function() {
    const codigo = document.getElementById("codigoBusca").value;
    const resultado = document.getElementById("resultadoBusca");

    if (!codigo) {
        resultado.textContent = "Digite o código da tarefa.";
        return;
    }

    try {
        const tarefa = buscarTarefa(codigo);

        resultado.textContent =
            `Tarefa #${tarefa.codigo}: ${tarefa.titulo} - ${
                tarefa.status ? "Concluída" : "Pendente"
            }`;

    } catch (erro) {
        resultado.textContent = erro.message;
    }
});

// Inicialização do sistema.
carregarTarefas();
listarTarefas();
atualizarResumo();
