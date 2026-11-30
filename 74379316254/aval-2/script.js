<!DOCTYPE html>
<html lang="pt-br">
<head>
    <meta charset="UTF-8">
    <title>Lista de Tarefas</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="container">
        <h1>📋 Minhas Tarefas</h1>
        
        <div class="adicionar">
            <input type="text" id="entrada" placeholder="Digite uma nova tarefa...">
            <button id="btnAdicionar">➕ Adicionar</button>
        </div>

        <ul id="lista">
            <!-- As tarefas vão aparecer aqui -->
        </ul>

        <div class="acoes">
            <button id="btnLimpar">🗑️ Limpar Concluídas</button>
            <span id="total">Total: 0 tarefa(s)</span>
        </div>
    </div>

    <script src="script.js"></script>
</body>
</html>