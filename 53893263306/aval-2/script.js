let produtos = [];

function cadastrar() {

    let codigo = Number(document.getElementById("codigo").value);
    let descricao = document.getElementById("descricao").value;
    let quantidade = Number(document.getElementById("quantidade").value);
    let valor = Number(document.getElementById("valor").value);

    if (document.getElementById("codigo").value === "" ||
        descricao === "" ||
        document.getElementById("quantidade").value === "" ||
        document.getElementById("valor").value === "" ||
        codigo <= 0 || quantidade < 0 || valor < 0) {

        alert("Preencha os campos corretamente!");
        return;
    }

    for (let i = 0; i < produtos.length; i++) {
        if (produtos[i].codigo === codigo) {
            alert("Código já cadastrado!");
            return;
        }
    }

    let produto = {
        codigo: codigo,
        descricao: descricao,
        quantidade: quantidade,
        valor: valor
    };

    produtos.push(produto);

    alert("Produto cadastrado com sucesso!");

    listar();
}

function listar() {

    let lista = document.getElementById("lista");

    lista.innerHTML = "";

    for (let i = 0; i < produtos.length; i++) {

        lista.innerHTML += `
            <div class="produto">
                Código: ${produtos[i].codigo}<br>
                Descrição: ${produtos[i].descricao}<br>
                Quantidade: ${produtos[i].quantidade}<br>
                Valor: R$ ${produtos[i].valor.toFixed(2)}
            </div>
        `;
    }

    if (produtos.length === 0) {
        lista.innerHTML = "Nenhum produto cadastrado.";
    }
}

function alterarValor() {

    let codigo = Number(document.getElementById("codigoAlterar").value);
    let valor = document.getElementById("novoValor").value;

    for (let i = 0; i < produtos.length; i++) {

        if (produtos[i].codigo === codigo && valor !== "" && Number(valor) >= 0) {

            produtos[i].valor = Number(valor);

            alert("Valor alterado com sucesso!");

            listar();
            return;
        }
    }

    alert("Produto não encontrado ou valor inválido!");
}

function alterarQuantidade() {

    let codigo = Number(document.getElementById("codigoAlterar").value);
    let quantidade = document.getElementById("novaQuantidade").value;

    for (let i = 0; i < produtos.length; i++) {

        if (produtos[i].codigo === codigo &&
            quantidade !== "" && Number(quantidade) >= 0) {

            produtos[i].quantidade = Number(quantidade);

            alert("Quantidade alterada com sucesso!");

            listar();
            return;
        }
    }

    alert("Produto não encontrado ou quantidade inválida!");
}