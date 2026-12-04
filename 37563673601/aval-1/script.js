
let produtos = [];

function cadastrarProduto() {
    let nome = prompt("Digite o nome do produto:");
    let quantidade = Number(prompt("Digite a quantidade:"));
    let preco = Number(prompt("Digite o preço do produto:"));

    let produto = {
        nome: nome,
        quantidade: quantidade,
        preco: preco
    };

    produtos.push(produto);

    console.log("Produto cadastrado com sucesso!");
}

function listarProdutos() {
    console.log("=== LISTA DE PRODUTOS ===");

    produtos.forEach(function(produto) {
        console.log("Nome: " + produto.nome);
        console.log("Quantidade: " + produto.quantidade);
        console.log("Preço: R$ " + produto.preco);
        console.log("----------------------");
    });
}

function consultarEstoque() {
    let nome = prompt("Digite o nome do produto:");

    let produto = produtos.find(function(item) {
        return item.nome === nome;
    });

    if (produto) {
        console.log("Produto: " + produto.nome);
        console.log("Quantidade em estoque: " + produto.quantidade);
    } else {
        console.log("Produto não encontrado!");
    }
}

function menu() {
    let opcao;

    do {
        opcao = prompt(
            "=== SISTEMA DE ESTOQUE ===\n" +
            "1 - Cadastrar produto\n" +
            "2 - Listar produtos\n" +
            "3 - Consultar estoque\n" +
            "4 - Sair"
        );

        switch (opcao) {
            case "1":
                cadastrarProduto();
                break;

            case "2":
                listarProdutos();
                break;

            case "3":
                consultarEstoque();
                break;

            case "4":
                console.log("Sistema encerrado!");
                break;

            default:
                console.log("Opção inválida!");
        }

    } while (opcao !== "4");
}

menu();
