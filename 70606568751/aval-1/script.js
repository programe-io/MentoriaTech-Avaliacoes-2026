
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Cadastro de Produtos</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

    <div class="container">
        <h1>Cadastro de Produtos</h1>

        <form id="formProduto">
            <label>Descrição do produto:</label>
            <input type="text" id="descricao" placeholder="Nome do produto" required>

            <label>Quantidade:</label>
            <input type="number" id="quantidade" placeholder="Quantidade" required>

            <label>Valor:</label>
            <input type="number" id="valor" placeholder="Preço do produto" step="0.01" required>

            <button type="submit">Cadastrar Produto</button>
        </form>

        <p id="erro" hidden></p>

        <h2>Lista de Produtos</h2>

        <div class="tabela">
            <table>
                <thead>
                    <tr>
                        <th>Código</th>
                        <th>Descrição</th>
                        <th>Quantidade</th>
                        <th>Valor (R$)</th>
                        <th>Ações</th>
                    </tr>
                </thead>

                <tbody id="listaProdutos"></tbody>
            </table>
        </div>
    </div>

    <script src="script.js"></script>
</body>
</html>
