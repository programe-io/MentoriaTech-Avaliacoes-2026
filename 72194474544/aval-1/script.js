let produtos = [];
function validarProduto(descricao, quantidade, valor) {
// valida os dados do produto
}
function cadastrarProduto(descricao, quantidade, valor) {
// cadastra um novo produto
}
function listarProdutos() {
// lista os produtos cadastrados
}
function atualizarValor(codigoProduto, novoValor) {
// atualiza o valor de um produto
}
function atualizarQuantidade(codigoProduto, novaQuantidade) {
// atualiza a quantidade de um produto
}
function validarProduto(descricao, quantidade, valor) {
if (descricao.length < 5) {
throw new Error("Descrição deve ter, no mínimo, cinco
caracteres");
}
if (quantidade < 1) {
throw new Error("Quantidade deve ser maior que zero");
}
if (valor < 0) {
throw new Error("Valor deve ser maior ou igual a zero");
}
  }
  if (descricao.length < 5) {
throw new Error("Descrição deve ter, no mínimo, cinco
caracteres");
}
if (quantidade < 1) {
throw new Error("Quantidade deve ser maior que zero");
}
cadastrarProduto("Mouse Logitech", 38, 99);
if (valor < 0) {
throw new Error("Valor deve ser maior ou igual a zero");
}
cadastrarProduto("Cadeira gamer", 12, 699);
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
validarProduto(descricao, quantidade, valor);
let novoProduto = {
 produtos.length + 1,
