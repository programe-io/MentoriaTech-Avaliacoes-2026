
let estoque = JSON.parse(localStorage.getItem("estoque")) || [];

// Cadastrar produto
function cadastrarProduto() {
    let codigo = Number(document.getElementById("codigo").value);
    let descricao = document.getElementById("descricao").value;
    let quantidade = Number(document.getElementById("quantidade").value);
    let valor = Number(document.getElementById("valor").value);

    if (!codigo || !descricao || quantidade < 0 || !valor || estoque.some(p => p.codigo === codigo)) {
        alert("Preencha os dados corretamente e use um código não cadastrado!");
        return;
    }

    let produto = {
        codigo: codigo,
        descricao: descricao,
        quantidade: quantidade,
        valor: valor
    };

    estoque.push(produto);

    // Armazenar estoque
    localStorage.setItem("estoque", JSON.stringify(estoque));

    alert("Produto cadastrado com sucesso!");

    document.getElementById("codigo").value = "";
    document.getElementById("descricao").value = "";
    document.getElementById("quantidade").value = "";
    document.getElementById("valor").value = "";

    listarProdutos();
}

// Listar produtos
function listarProdutos() {
    let lista = document.getElementById("lista");

    lista.innerHTML = "";

    if (estoque.length === 0) {
        lista.innerHTML = "Nenhum produto cadastrado.";
        return;
    }

    estoque.forEach(produto => {
        lista.innerHTML += `
            <div class="produto">
                <strong>Código:</strong> ${produto.codigo}<br>
                <strong>Descrição:</strong> ${produto.descricao}<br>
                <strong>Quantidade:</strong> ${produto.quantidade}<br>
                <strong>Valor:</strong> R$ ${produto.valor.toFixed(2)}
            </div>
        `;
    });
}

// Consultar produto
function consultarProduto() {
    let codigo = Number(document.getElementById("consulta").value);

    let produto = estoque.find(p => p.codigo === codigo);

    let resultado = document.getElementById("resultado");

    if (produto) {
        resultado.innerHTML = `
            <div class="produto">
                <strong>Produto encontrado!</strong><br>
                Código: ${produto.codigo}<br>
                Descrição: ${produto.descricao}<br>
                Quantidade: ${produto.quantidade}<br>
                Valor: R$ ${produto.valor.toFixed(2)}
            </div>
        `;
    } else {
        resultado.innerHTML = "Produto não encontrado!";
    }
}

// Mostrar produtos salvos ao abrir a página
listarProdutos();
