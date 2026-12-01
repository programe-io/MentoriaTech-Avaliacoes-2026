
let produtos = [];

function cadastrarProduto() {
    let codigo = Number(prompt("Digite o código do produto:"));
    let nome = prompt("Digite o nome do produto:");
    let quantidade = Number(prompt("Digite a quantidade:"));
    let preco = Number(prompt("Digite o preço:"));

    produtos.push({
        codigo: codigo,
        nome: nome,
        quantidade: quantidade,
        preco: preco
    });

    alert("Produto cadastrado com sucesso!");
}

function listarProdutos() {
    if (produtos.length === 0) {
        alert("Nenhum produto cadastrado!");
        return;
    }

    let lista = "=== PRODUTOS EM ESTOQUE ===\n";

    produtos.forEach(produto => {
        lista += `Código: ${produto.codigo}\n`;
        lista += `Nome: ${produto.nome}\n`;
        lista += `Quantidade: ${produto.quantidade}\n`;
        lista += `Preço: R$ ${produto.preco.toFixed(2)}\n`;
        lista += "----------------------\n";
    });

    alert(lista);
}

function consultarProduto() {
    let codigo = Number(prompt("Digite o código do produto:"));

    let produto = produtos.find(p => p.codigo === codigo);

    if (produto) {
        alert(`Nome: ${produto.nome}\nQuantidade: ${produto.quantidade}\nPreço: R$ ${produto.preco.toFixed(2)}`);
    } else {
        alert("Produto não encontrado!");
    }
}

function atualizarEstoque() {
    let codigo = Number(prompt("Digite o código do produto:"));

    let produto = produtos.find(p => p.codigo === codigo);

    if (produto) {
        produto.quantidade = Number(prompt("Digite a nova quantidade:"));
        alert("Estoque atualizado!");
    } else {
        alert("Produto não encontrado!");
    }
}

function removerProduto() {
    let codigo = Number(prompt("Digite o código do produto:"));

    let indice = produtos.findIndex(p => p.codigo === codigo);

    if (indice !== -1) {
        produtos.splice(indice, 1);
        alert("Produto removido com sucesso!");
    } else {
        alert("Produto não encontrado!");
    }
}

function menu() {
    let opcao;

    do {
        opcao = prompt(
            "=== SISTEMA DE ESTOQUE ===\n" +
            "1 - Cadastrar produto\n" +
            "2 - Listar produtos\n" +
            "3 - Consultar produto\n" +
            "4 - Atualizar estoque\n" +
            "5 - Remover produto\n" +
            "0 - Sair"
        );

        switch (opcao) {
            case "1":
                cadastrarProduto();
                break;

            case "2":
                listarProdutos();
                break;

            case "3":
                consultarProduto();
                break;

            case "4":
                atualizarEstoque();
                break;

            case "5":
                removerProduto();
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

let produtos = [];

function cadastrarProduto() {
    let codigo = Number(prompt("Digite o código do produto:"));
    let nome = prompt("Digite o nome do produto:");
    let quantidade = Number(prompt("Digite a quantidade:"));
    let preco = Number(prompt("Digite o preço:"));

    produtos.push({
        codigo: codigo,
        nome: nome,
        quantidade: quantidade,
        preco: preco
    });

    alert("Produto cadastrado com sucesso!");
}

function listarProdutos() {
    if (produtos.length === 0) {
        alert("Nenhum produto cadastrado!");
        return;
    }

    let lista = "=== PRODUTOS EM ESTOQUE ===\n";

    produtos.forEach(produto => {
        lista += `Código: ${produto.codigo}\n`;
        lista += `Nome: ${produto.nome}\n`;
        lista += `Quantidade: ${produto.quantidade}\n`;
        lista += `Preço: R$ ${produto.preco.toFixed(2)}\n`;
        lista += "----------------------\n";
    });

    alert(lista);
}

function consultarProduto() {
    let codigo = Number(prompt("Digite o código do produto:"));

    let produto = produtos.find(p => p.codigo === codigo);

    if (produto) {
        alert(`Nome: ${produto.nome}\nQuantidade: ${produto.quantidade}\nPreço: R$ ${produto.preco.toFixed(2)}`);
    } else {
        alert("Produto não encontrado!");
    }
}

function atualizarEstoque() {
    let codigo = Number(prompt("Digite o código do produto:"));

    let produto = produtos.find(p => p.codigo === codigo);

    if (produto) {
        produto.quantidade = Number(prompt("Digite a nova quantidade:"));
        alert("Estoque atualizado!");
    } else {
        alert("Produto não encontrado!");
    }
}

function removerProduto() {
    let codigo = Number(prompt("Digite o código do produto:"));

    let indice = produtos.findIndex(p => p.codigo === codigo);

    if (indice !== -1) {
        produtos.splice(indice, 1);
        alert("Produto removido com sucesso!");
    } else {
        alert("Produto não encontrado!");
    }
}

function menu() {
    let opcao;

    do {
        opcao = prompt(
            "=== SISTEMA DE ESTOQUE ===\n" +
            "1 - Cadastrar produto\n" +
            "2 - Listar produtos\n" +
            "3 - Consultar produto\n" +
            "4 - Atualizar estoque\n" +
            "5 - Remover produto\n" +
            "0 - Sair"
        );

        switch (opcao) {
            case "1":
                cadastrarProduto();
                break;

            case "2":
                listarProdutos();
                break;

            case "3":
                consultarProduto();
                break;

            case "4":
                atualizarEstoque();
                break;

            case "5":
                removerProduto();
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

let produtos = [];

function cadastrarProduto() {
    let codigo = Number(prompt("Digite o código do produto:"));
    let nome = prompt("Digite o nome do produto:");
    let quantidade = Number(prompt("Digite a quantidade:"));
    let preco = Number(prompt("Digite o preço:"));

    produtos.push({
        codigo: codigo,
        nome: nome,
        quantidade: quantidade,
        preco: preco
    });

    alert("Produto cadastrado com sucesso!");
}

function listarProdutos() {
    if (produtos.length === 0) {
        alert("Nenhum produto cadastrado!");
        return;
    }

    let lista = "=== PRODUTOS EM ESTOQUE ===\n";

    produtos.forEach(produto => {
        lista += `Código: ${produto.codigo}\n`;
        lista += `Nome: ${produto.nome}\n`;
        lista += `Quantidade: ${produto.quantidade}\n`;
        lista += `Preço: R$ ${produto.preco.toFixed(2)}\n`;
        lista += "----------------------\n";
    });

    alert(lista);
}

function consultarProduto() {
    let codigo = Number(prompt("Digite o código do produto:"));

    let produto = produtos.find(p => p.codigo === codigo);

    if (produto) {
        alert(`Nome: ${produto.nome}\nQuantidade: ${produto.quantidade}\nPreço: R$ ${produto.preco.toFixed(2)}`);
    } else {
        alert("Produto não encontrado!");
    }
}

function atualizarEstoque() {
    let codigo = Number(prompt("Digite o código do produto:"));

    let produto = produtos.find(p => p.codigo === codigo);

    if (produto) {
        produto.quantidade = Number(prompt("Digite a nova quantidade:"));
        alert("Estoque atualizado!");
    } else {
        alert("Produto não encontrado!");
    }
}

function removerProduto() {
    let codigo = Number(prompt("Digite o código do produto:"));

    let indice = produtos.findIndex(p => p.codigo === codigo);

    if (indice !== -1) {
        produtos.splice(indice, 1);
        alert("Produto removido com sucesso!");
    } else {
        alert("Produto não encontrado!");
    }
}

function menu() {
    let opcao;

    do {
        opcao = prompt(
            "=== SISTEMA DE ESTOQUE ===\n" +
            "1 - Cadastrar produto\n" +
            "2 - Listar produtos\n" +
            "3 - Consultar produto\n" +
            "4 - Atualizar estoque\n" +
            "5 - Remover produto\n" +
            "0 - Sair"
        );

        switch (opcao) {
            case "1":
                cadastrarProduto();
                break;

            case "2":
                listarProdutos();
                break;

            case "3":
                consultarProduto();
                break;

            case "4":
                atualizarEstoque();
                break;

            case "5":
                removerProduto();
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
