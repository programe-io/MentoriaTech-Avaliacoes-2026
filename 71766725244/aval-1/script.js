
let produtos = [];

function cadastrar() {

    let codigo = document.getElementById("codigo").value;
    let descricao = document.getElementById("descricao").value;
    let quantidade = Number(document.getElementById("quantidade").value);
    let valor = Number(document.getElementById("valor").value);

    if (codigo == "" || descricao == "" ||
        document.getElementById("quantidade").value == "" ||
        document.getElementById("valor").value == "") {

        alert("Preencha todos os campos!");
        return;
    }

    produtos.push({
        codigo,
        descricao,
        quantidade,
        valor
    });

    alert("Produto cadastrado!");

    listar();
}

function listar() {

    let lista = document.getElementById("lista");

    lista.innerHTML = "";

    for (let produto of produtos) {

        lista.innerHTML += `
            <div class="produto">
                Código: ${produto.codigo}<br>
                Descrição: ${produto.descricao}<br>
                Quantidade: ${produto.quantidade}<br>
                Valor: R$ ${produto.valor.toFixed(2)}
            </div>
        `;
    }
}

function alterarValor() {

    let codigo = document.getElementById("codigoAlterar").value;
    let valor = Number(document.getElementById("novoValor").value);

    let produto = produtos.find(p => p.codigo == codigo);

    if (produto && document.getElementById("novoValor").value != "") {

        produto.valor = valor;

        alert("Valor alterado!");

        listar();

    } else {
        alert("Produto não encontrado ou valor inválido!");
    }
}

function alterarQuantidade() {

    let codigo = document.getElementById("codigoAlterar").value;
    let quantidade = Number(document.getElementById("novaQuantidade").value);

    let produto = produtos.find(p => p.codigo == codigo);

    if (produto && document.getElementById("novaQuantidade").value != "") {

        produto.quantidade = quantidade;

        alert("Quantidade alterada!");

        listar();

    } else {
        alert("Produto não encontrado ou quantidade inválida!");
    }
}
