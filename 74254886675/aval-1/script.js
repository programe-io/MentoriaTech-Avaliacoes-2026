
// Recupera os produtos salvos
let produtos = JSON.parse(
    localStorage.getItem("produtos")
) || [];

let codigoEdicao = null;

// Seleciona os elementos do HTML
const form = document.getElementById("formProduto");
const descricao = document.getElementById("descricao");
const quantidade = document.getElementById("quantidade");
const valor = document.getElementById("valor");
const lista = document.getElementById("listaProdutos");
const botao = document.getElementById("btnCadastrar");

// Salva os produtos no navegador
function salvarProdutos() {
    localStorage.setItem(
        "produtos",
        JSON.stringify(produtos)
    );
}

// Formata o valor em reais
function formatarValor(valor) {
    return Number(valor).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

// Mostra os produtos na tabela
function mostrarProdutos() {

    lista.innerHTML = "";

    if (produtos.length === 0) {
        lista.innerHTML = `
            <tr>
                <td colspan="5">
                    Nenhum produto cadastrado.
                </td>
            </tr>
        `;
        return;
    }

    produtos.forEach((produto) => {

        const linha = document.createElement("tr");

        const codigo = document.createElement("td");
        codigo.textContent = produto.codigo;

        const nome = document.createElement("td");
        nome.textContent = produto.descricao;

        const qtd = document.createElement("td");
        qtd.textContent = produto.quantidade;

        const preco = document.createElement("td");
        preco.textContent = formatarValor(produto.valor);

        const acoes = document.createElement("td");

        const editar = document.createElement("button");
        editar.textContent = "Editar";
        editar.className = "editar";
        editar.onclick = () => editarProduto(produto.codigo);

        const excluir = document.createElement("button");
        excluir.textContent = "Excluir";
        excluir.className = "excluir";
        excluir.onclick = () => excluirProduto(produto.codigo);

        acoes.appendChild(editar);
        acoes.appendChild(excluir);

        linha.appendChild(codigo);
        linha.appendChild(nome);
        linha.appendChild(qtd);
        linha.appendChild(preco);
        linha.appendChild(acoes);

        lista.appendChild(linha);

    });
}

// Cadastra ou atualiza um produto
form.addEventListener("submit", function(event) {

    event.preventDefault();

    const nome = descricao.value.trim();
    const qtd = Number(quantidade.value);
    const preco = Number(valor.value);

    if (
        !nome ||
        !Number.isInteger(qtd) ||
        qtd < 0 ||
        !Number.isFinite(preco) ||
        preco < 0
    ) {
        alert("Preencha os campos corretamente!");
        return;
    }

    if (codigoEdicao !== null) {

        const produto = produtos.find(
            p => p.codigo === codigoEdicao
        );

        produto.descricao = nome;
        produto.quantidade = qtd;
        produto.valor = preco;

        codigoEdicao = null;

        botao.textContent = "Cadastrar Produto";

        alert("Produto atualizado com sucesso!");

    } else {

        const novoProduto = {
            codigo: Date.now(),
            descricao: nome,
            quantidade: qtd,
            valor: preco
        };

        produtos.push(novoProduto);

        alert("Produto cadastrado com sucesso!");

    }

    salvarProdutos();
    mostrarProdutos();

    form.reset();

});

// Edita um produto
function editarProduto(codigo) {

    const produto = produtos.find(
        p => p.codigo === codigo
    );

    descricao.value = produto.descricao;
    quantidade.value = produto.quantidade;
    valor.value = produto.valor;

    codigoEdicao = codigo;

    botao.textContent = "Salvar Alterações";

    descricao.focus();

}

// Exclui um produto
function excluirProduto(codigo) {

    const confirmar = confirm(
        "Deseja realmente excluir este produto?"
    );

    if (confirmar) {

        produtos = produtos.filter(
            p => p.codigo !== codigo
        );

        salvarProdutos();
        mostrarProdutos();

    }

}

// Carrega os produtos ao abrir o site
mostrarProdutos();
