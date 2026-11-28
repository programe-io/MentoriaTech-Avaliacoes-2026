
let carrinho = [];

function adicionar(nome, preco) {
    let produto = carrinho.find(p => p.nome === nome);

    if (produto) {
        produto.quantidade++;
    } else {
        carrinho.push({
            nome: nome,
            preco: preco,
            quantidade: 1
        });
    }

    atualizarCarrinho();
}

function aumentar(index) {
    carrinho[index].quantidade++;
    atualizarCarrinho();
}

function diminuir(index) {
    if (carrinho[index].quantidade > 1) {
        carrinho[index].quantidade--;
    } else {
        carrinho.splice(index, 1);
    }

    atualizarCarrinho();
}

function remover(index) {
    carrinho.splice(index, 1);
    atualizarCarrinho();
}

function atualizarCarrinho() {
    let lista = document.getElementById("lista");
    let total = 0;
    let contador = 0;

    lista.innerHTML = "";

    carrinho.forEach((produto, index) => {
        let subtotal = produto.preco * produto.quantidade;

        total += subtotal;
        contador += produto.quantidade;

        lista.innerHTML += `
            <div class="item">
                <div>
                    <strong>${produto.nome}</strong>
                    <p>R$ ${produto.preco.toFixed(2).replace(".", ",")}</p>
                </div>

                <div class="quantidade">
                    <button onclick="diminuir(${index})">-</button>

                    <strong>${produto.quantidade}</strong>

                    <button onclick="aumentar(${index})">+</button>
                </div>

                <strong>
                    R$ ${subtotal.toFixed(2).replace(".", ",")}
                </strong>

                <button class="remover"
                    onclick="remover(${index})">
                    Remover
                </button>
            </div>
        `;
    });

    document.getElementById("total").innerText =
        total.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });

    document.getElementById("contador").innerText = contador;
}

function mostrarCarrinho() {
    document.getElementById("carrinho").scrollIntoView({
        behavior: "smooth"
    });
}

function finalizarCompra() {
    if (carrinho.length === 0) {
        alert("Seu carrinho está vazio!");
        return;
    }

    alert("Compra simulada com sucesso!");

    carrinho = [];
    atualizarCarrinho();
}
