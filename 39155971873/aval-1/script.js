
let estoque = [];

function cadastrarProduto() {
    let nome = prompt("Nome do produto:");
    let preco = Number(prompt("Preço do produto:"));
    let quantidade = Number(prompt("Quantidade em estoque:"));

    if (!nome || preco <= 0 || quantidade < 0) {
        alert("Dados inválidos!");
        return;
    }

    let produto = {
        id: Date.now(),
        nome: nome,
        preco: preco,
        quantidade: quantidade
    };

    estoque.push(produto);

    alert("Produto cadastrado com sucesso!");
}

function listarProdutos() {
    if (estoque.length === 0) {
        alert("Estoque vazio!");
        return;
    }

    let lista = "=== LISTA DE PRODUTOS ===\n";

    estoque.forEach((produto) => {
        lista += `
ID: ${produto.id}
Nome: ${produto.nome}
Preço: R$ ${produto.preco.toFixed(2)}
Quantidade: ${produto.quantidade}
-------------------------
`;
    });

    alert(lista);
}

function entradaEstoque() {
    let id = Number(prompt("Digite o ID do produto:"));

    let produto = estoque.find(p => p.id === id);

    if (!produto) {
        alert("Produto não encontrado!");
        return;
    }

    let quantidade = Number(prompt("Quantidade de entrada:"));

    if (quantidade <= 0) {
        alert("Quantidade inválida!");
        return;
    }

    produto.quantidade += quantidade;

    alert("Entrada realizada com sucesso!");
}

function saidaEstoque() {
    let id = Number(prompt("Digite o ID do produto:"));

    let produto = estoque.find(p => p.id === id);

    if (!produto) {
        alert("Produto não encontrado!");
        return;
    }

    let quantidade = Number(prompt("Quantidade de saída:"));

    if (quantidade <= 0 || quantidade > produto.quantidade) {
        alert("Quantidade inválida ou estoque insuficiente!");
        return;
    }

    produto.quantidade -= quantidade;

    alert("Saída realizada com sucesso!");
}

function excluirProduto() {
    let id = Number(prompt("Digite o ID do produto:"));

    let indice = estoque.findIndex(p => p.id === id);

    if (indice === -1) {
        alert("Produto não encontrado!");
        return;
    }

    estoque.splice(indice, 1);

    alert("Produto excluído com sucesso!");
}

function valorTotalEstoque() {
    let total = estoque.reduce((soma, produto) => {
        return soma + produto.preco * produto.quantidade;
    }, 0);

    alert("Valor total do estoque: R$ " + total.toFixed(2));
}

function menu() {
    let opcao;

    do {
        opcao = prompt(`
===== SISTEMA DE ESTOQUE =====

1 - Cadastrar produto
2 - Listar produtos
3 - Entrada de estoque
4 - Saída de estoque
5 - Excluir produto
6 - Valor total do estoque
0 - Sair

Escolha uma opção:
`);

        switch (opcao) {
            case "1":
                cadastrarProduto();
                break;

            case "2":
                listarProdutos();
                break;

            case "3":
                entradaEstoque();
                break;

            case "4":
                saidaEstoque();
                break;

            case "5":
                excluirProduto();
                break;

            case "6":
                valorTotalEstoque();
                break;

            case "0":
                alert("Sistema encerrado!");
                break;

            default:
                alert("Opção inválida!");
        }

    } while (opcao !== "0");
}

menu();
