
document.getElementById("btAdd").onclick = Add;
document.getElementById("btAtualizar").onclick = Atualizar;
document.getElementById("btExcluir").onclick = Excluir;

const descricao = document.getElementById("nomeP");
const qtd = document.getElementById("qtdP");
const valor = document.getElementById("precoP");

let produtos = [];

function Add() {
    try {
        ValidarProdutos(descricao.value, qtd.value, valor.value);

        let novoProduto = {
            codigo: produtos.length + 1,
            descricao: descricao.value,
            quantidade: Number(qtd.value),
            valor: Number(valor.value)
        };

        produtos.push(novoProduto);

        limparCampos();
        exibirProduto();

        alert("Produto cadastrado com sucesso!");

    } catch (erro) {
        alert(erro.message);
    }
}

function limparCampos() {
    descricao.value = "";
    qtd.value = "";
    valor.value = "";
    descricao.focus();
}

function exibirProduto() {
    const listaUl = document.getElementById("listaProdutos");

    listaUl.innerHTML = produtos.map(item => `
        <li>
            <strong>Código:</strong> ${item.codigo} |
            <strong>Produto:</strong> ${item.descricao} |
            <strong>Qtd:</strong> ${item.quantidade} |
            <strong>Valor:</strong> R$ ${item.valor.toFixed(2)}
        </li>
    `).join('');
}

function Atualizar() {
    let codigo = Number(prompt("Digite o código do produto:"));

    let produtoEncontrado = produtos.find(
        item => item.codigo === codigo
    );

    if (!produtoEncontrado) {
        alert("Produto não encontrado!");
        return;
    }

    let novoValor = Number(prompt("Digite o novo valor:"));

    if (!Number.isFinite(novoValor) || novoValor < 0) {
        alert("Digite um valor válido!");
        return;
    }

    produtoEncontrado.valor = novoValor;

    exibirProduto();

    alert("Produto atualizado com sucesso!");
}

function Excluir() {
    let codigo = Number(prompt("Digite o código do produto:"));

    let indice = produtos.findIndex(
        item => item.codigo === codigo
    );

    if (indice === -1) {
        alert("Produto não encontrado!");
        return;
    }

    produtos.splice(indice, 1);

    exibirProduto();

    alert("Produto excluído com sucesso!");
}

function ValidarProdutos(descricao, qtd, valor) {

    if (descricao.trim().length < 5) {
        throw new Error("A descrição deve ter no mínimo 5 caracteres!");
    }

    if (qtd === "" || Number(qtd) < 1 ||
        !Number.isInteger(Number(qtd))) {
        throw new Error("Quantidade deve ser maior que zero!");
    }

    if (valor === "" || !Number.isFinite(Number(valor)) ||
        Number(valor) < 0) {
        throw new Error("Valor deve ser maior ou igual a zero!");
    }
}
