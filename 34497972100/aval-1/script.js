
let produtos = [];

function cadastrar() {
    let codigo = Number(document.getElementById("codigo").value);
    let descricao = document.getElementById("descricao").value;
    let quantidade = Number(document.getElementById("quantidade").value);
    let valor = Number(document.getElementById("valor").value);

    if (!codigo || !descricao || !quantidade || !valor) {
        alert("Preencha todos os campos!");
        return;
    }

    if (produtos.some(p => p.codigo === codigo)) {
        alert("Código já cadastrado!");
        return;
    }

    produtos.push({ codigo, descricao, quantidade, valor });

    alert("Produto cadastrado com sucesso!");
}

function listar() {
    let lista = document.getElementById("lista");
    lista.innerHTML = "<h3>Produtos cadastrados:</h3>";

    if (produtos.length === 0) {
        lista.innerHTML += "Nenhum produto cadastrado.";
        return;
    }

    produtos.forEach(p => {
        lista.innerHTML += `
            <div class="produto">
                Código: ${p.codigo}<br>
                Descrição: ${p.descricao}<br>
                Quantidade: ${p.quantidade}<br>
                Valor: R$ ${p.valor.toFixed(2)}
            </div>
        `;
    });
}

function alterarValor() {
    let codigo = Number(document.getElementById("codigoAlterar").value);
    let produto = produtos.find(p => p.codigo === codigo);
    let valor = document.getElementById("novoValor").value;

    if (produto && valor !== "" && Number(valor) >= 0) {
        produto.valor = Number(valor);
        alert("Valor alterado!");
        listar();
    } else {
        alert("Produto não encontrado ou valor inválido!");
    }
}

function alterarQuantidade() {
    let codigo = Number(document.getElementById("codigoAlterar").value);
    let produto = produtos.find(p => p.codigo === codigo);
    let quantidade = document.getElementById("novaQuantidade").value;

    if (produto && quantidade !== "" && Number(quantidade) >= 0) {
        produto.quantidade = Number(quantidade);
        alert("Quantidade alterada!");
        listar();
    } else {
        alert("Produto não encontrado ou quantidade inválida!");
    }
}
