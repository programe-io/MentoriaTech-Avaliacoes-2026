
<!DOCTYPE html>
<html lang="pt-br">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Sistema de Estoque</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

    <div class="container">
        <h1>Sistema de Estoque</h1>

        <h2>Cadastrar Produto</h2>

        <div class="formulario">
            <input type="number" id="codigo" placeholder="Código">
            <input type="text" id="descricao" placeholder="Descrição">
            <input type="number" id="quantidade" placeholder="Quantidade">
            <input type="number" id="valor" placeholder="Valor" step="0.01">

            <button onclick="cadastrarProduto()">Cadastrar Produto</button>
        </div>

        <h2>Alterar Produto</h2>

        <div class="formulario">
            <input type="number" id="codigoAlterar" placeholder="Código do produto">
            <input type="number" id="novoValor" placeholder="Novo valor" step="0.01">

            <button onclick="alterarValor()">Alterar Valor</button>
        </div>

        <div class="formulario">
            <input type="number" id="novaQuantidade" placeholder="Nova quantidade">

            <button onclick="alterarQuantidade()">Alterar Quantidade</button>
        </div>

        <h2>Produtos Cadastrados</h2>

        <table>
            <thead>
                <tr>
                    <th>Código</th>
                    <th>Descrição</th>
                    <th>Quantidade</th>
                    <th>Valor</th>
                </tr>
            </thead>

            <tbody id="listaProdutos">
            </tbody>
        </table>
    </div>

    <script src="script.js"></script>
</body>
</html>
