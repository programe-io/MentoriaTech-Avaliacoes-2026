
// Recuperar produtos salvos no navegador
let produtos = JSON.parse(localStorage.getItem("produtos")) || [];

// Capturar elementos HTML
const formProduto = document.getElementById("formProduto");
const listaProdutos = document.getElementById("listaProdutos");

// Salvar produtos
function salvarProdutos() {
    localStorage.setItem("produtos", JSON.stringify(produtos));
}

// Cadastrar produto
formProduto.addEventListener("submit", function(event) {

    event.preventDefault();

    const codigo = Number(document.getElementById("codigo").value);
    const descricao = document.getElementById("descricao").value.trim();
    const quantidade = Number(document.getElementById("quantidade").value);
    const valor = Number(document.getElementById("valor").value);

    if (!descricao || quantidade < 0 || valor < 0) {
        alert("Preencha os campos corretamente!");
        return;
    }

    // Verificar se o código já existe
    const existe = produtos.find(p => p.codigo === codigo);

    if (existe) {
        alert("Já existe um produto com esse código!");
        return;
    }

    // Criar objeto do produto
    const produto = {
        codigo: codigo,
        descricao: descricao,
        quantidade: quantidade,
        valor: valor
    };

    // Adicionar produto ao array
    produtos.push(produto);

    salvarProdutos();

    // Limpar formulário
    formProduto.reset();

    // Atualizar lista
    render();

    alert("Produto cadastrado com sucesso!");
});


// Listar produtos
function render() {

    listaProdutos.innerHTML = "";

    produtos.forEach(function(produto) {

        const linha = document.createElement("tr");

        linha.innerHTML = `
            <td>${produto.codigo}</td>
            <td>${produto.descricao}</td>
            <td>${produto.quantidade}</td>
            <td>R$ ${produto.valor.toFixed(2)}</td>
            <td>
                <button class="editar" data-acao="valor"
                    data-id="${produto.codigo}">
                    Alterar valor
                </button>

                <button class="editar" data-acao="quantidade"
                    data-id="${produto.codigo}">
                    Alterar quantidade
                </button>

                <button class="excluir" data-acao="excluir"
                    data-id="${produto.codigo}">
                    Excluir
                </button>
            </td>
        `;

        listaProdutos.appendChild(linha);

    });

}


// Delegação de eventos para os botões
listaProdutos.addEventListener("click", function(event) {

    const botao = event.target.closest("button");

    if (!botao) return;

    const codigo = Number(botao.dataset.id);
    const acao = botao.dataset.acao;

    const produto = produtos.find(p => p.codigo === codigo);

    if (!produto) return;


    // Alterar valor
    if (acao === "valor") {

        const novoValor = prompt("Digite o novo valor:");

        if (novoValor === null || novoValor.trim() === "") return;

        const valor = Number(novoValor);

        if (!Number.isFinite(valor) || valor < 0) {
            alert("Digite um valor válido!");
            return;
        }

        produto.valor = valor;

        alert("Valor atualizado com sucesso!");
    }


    // Alterar quantidade
    else if (acao === "quantidade") {

        const novaQuantidade = prompt("Digite a nova quantidade:");

        if (novaQuantidade === null || novaQuantidade.trim() === "") return;

        const quantidade = Number(novaQuantidade);

        if (!Number.isInteger(quantidade) || quantidade < 0) {
            alert("Digite uma quantidade inteira válida!");
            return;
        }

        produto.quantidade = quantidade;

        alert("Quantidade atualizada com sucesso!");
    }


    // Excluir produto
    else if (acao === "excluir") {

        const confirmar = confirm("Deseja excluir este produto?");

        if (!confirmar) return;

        produtos = produtos.filter(p => p.codigo !== codigo);

        alert("Produto excluído!");
    }

    salvarProdutos();

    render();

});


// Mostrar produtos ao abrir a página
render();
