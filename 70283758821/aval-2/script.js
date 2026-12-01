
// Array que armazena as tarefas
const tarefas = [];

// Contador para gerar códigos únicos
let contadorCodigo = 0;

// 1. Função para validar os dados da tarefa
function validarDadosDaTarefa(titulo, prioridade) {
    if (titulo.length < 5) {
        throw new Error("O título deve ter no mínimo 5 caracteres.");
    }

    if (prioridade < 1 || prioridade > 3) {
        throw new Error("A prioridade deve estar entre 1 e 3.");
    }
}

// 2. Função para buscar uma tarefa pelo código
function buscarTarefa(codigo) {
    const tarefa = tarefas.find(t => t.codigo === codigo);

    if (!tarefa) {
        throw new Error("Tarefa não encontrada.");
    }

    return tarefa;
}

// 3. Função para cadastrar uma tarefa
function cadastrarTarefa(titulo, prioridade) {
    validarDadosDaTarefa(titulo, prioridade);

    contadorCodigo++;

    const tarefa = {
        codigo: contadorCodigo,
        titulo: titulo,
        prioridade: prioridade,
        status: true
    };

    tarefas.push(tarefa);

    console.log("Tarefa cadastrada com sucesso!");

    return tarefa;
}

// 4. Função para listar as tarefas
function listarTarefas() {
    return tarefas;
}

// 5. Função para concluir uma tarefa
function concluirTarefa(codigo) {
    const tarefa = buscarTarefa(codigo);

    if (!tarefa.status) {
        throw new Error("Esta tarefa já foi concluída.");
    }

    tarefa.status = false;

    console.log("Tarefa concluída com sucesso!");

    return tarefa;
}

// 6. Função para alterar a prioridade
function alterarPrioridade(codigo, novaPrioridade) {
    const tarefa = buscarTarefa(codigo);

    validarDadosDaTarefa(tarefa.titulo, novaPrioridade);

    tarefa.prioridade = novaPrioridade;

    console.log("Prioridade alterada com sucesso!");

    return tarefa;
}

// 7. Testando o gerenciador de tarefas

try {
    // Cadastrando tarefas
    cadastrarTarefa("Estudar JavaScript", 1);
    cadastrarTarefa("Fazer exercícios", 2);
    cadastrarTarefa("Organizar o quarto", 3);

    // Listando tarefas
    console.log("Lista de tarefas:");
    console.log(listarTarefas());

    // Buscando uma tarefa
    console.log("Tarefa encontrada:");
    console.log(buscarTarefa(1));

    // Concluindo uma tarefa
    concluirTarefa(1);

    // Alterando prioridade
    alterarPrioridade(2, 1);

    // Listando novamente
    console.log("Lista atualizada:");
    console.log(listarTarefas());

} catch (erro) {
    console.error("Erro:", erro.message);
}

<!DOCTYPE html>
<html lang="pt-BR">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>Gerenciador de Tarefas</title>

    <link rel="stylesheet" href="style.css">
</head>

<body>

    <main class="container">

        <h1>Gerenciador de Tarefas</h1>

        <p class="descricao">
            Cadastre, consulte e organize suas tarefas.
        </p>

        <!-- Formulário de cadastro -->
        <section class="cadastro">

            <h2>Nova Tarefa</h2>

            <form id="formTarefa">

                <label for="titulo">Título da tarefa:</label>

                <input
                    type="text"
                    id="titulo"
                    placeholder="Digite o nome da tarefa"
                    required
                >

                <label for="prioridade">Prioridade:</label>

                <select id="prioridade" required>
                    <option value="">Selecione</option>
                    <option value="1">1 - Alta</option>
                    <option value="2">2 - Média</option>
                    <option value="3">3 - Baixa</option>
                </select>

                <button type="submit">
                    Cadastrar tarefa
                </button>

            </form>

            <p id="mensagemErro" hidden></p>
            <p id="mensagemSucesso" hidden></p>

        </section>

        <!-- Lista de tarefas -->
        <section class="lista">

            <h2>Minhas Tarefas</h2>

            <ul id="listaTarefas">
                <!-- As tarefas serão adicionadas pelo JavaScript -->
            </ul>

        </section>

    </main>

    <script src="gerenciador.js"></script>

</body>
</html>
