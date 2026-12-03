let produtos = [];

function validarProduto(descricao, quantidade, valor) {
if (typeof descricao !== &quot;string&quot; || descricao.length &lt; 5) {
throw new Error(&quot;Descrição deve ter, no mínimo, cinco caracteres&quot;);
}

if (quantidade &lt; 1) {
throw new Error(&quot;Quantidade deve ser maior que zero&quot;);
}

if (valor &lt; 0) {
throw new Error(&quot;Valor deve ser maior ou igual a zero&quot;);
}
}

function cadastrarProduto(descricao, quantidade, valor) {
validarProduto(descricao, quantidade, valor);

let novoProduto = {
codigo: produtos.length + 1,
descricao: descricao,
quantidade: quantidade,
valor: valor
};

produtos.push(novoProduto);
}

function listarProdutos() {
console.log(produtos);
}

function atualizarValor(codigoProduto, novoValor) {
if (novoValor &lt; 0) {
throw new Error(&quot;Valor deve ser maior ou igual a zero&quot;);
}

const produto = produtos.find(
(prod) =&gt; prod.codigo === codigoProduto
);

if (produto) {
produto.valor = novoValor;
} else {
throw new Error(&quot;Produto não encontrado&quot;);
}
}

