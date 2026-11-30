CADASTRO DOS PRODUTOS
================================= */

const produtos = [

    {
        id: 1,
        nome: "Tênis Esportivo",
        categoria: "tenis",
        preco: 199.90,
        desconto: 10,
        imagem: "https://placehold.co/400x400/eeeeee/222222?text=Tenis+Esportivo"
    },

    {
        id: 2,
        nome: "Tênis Casual",
        categoria: "tenis",
        preco: 159.90,
        desconto: 0,
        imagem: "https://placehold.co/400x400/eeeeee/222222?text=Tenis+Casual"
    },

    {
        id: 3,
        nome: "Sapato Social",
        categoria: "social",
        preco: 249.90,
        desconto: 15,
        imagem: "https://placehold.co/400x400/eeeeee/222222?text=Sapato+Social"
    },

    {
        id: 4,
        nome: "Sapato Executivo",
        categoria: "social",
        preco: 219.90,
        desconto: 0,
        imagem: "https://placehold.co/400x400/eeeeee/222222?text=Executivo"
    },

    {
        id: 5,
        nome: "Sandália Casual",
        categoria: "sandalia",
        preco: 89.90,
        desconto: 10,
        imagem: "https://placehold.co/400x400/eeeeee/222222?text=Sandalia"
    },

    {
        id: 6,
        nome: "Sandália Confort",
        categoria: "sandalia",
        preco: 99.90,
        desconto: 0,
        imagem: "https://placehold.co/400x400/eeeeee/222222?text=Confort"
    },

    {
        id: 7,
        nome: "Bota Masculina",
        categoria: "bota",
        preco: 299.90,
        desconto: 20,
        imagem: "https://placehold.co/400x400/eeeeee/222222?text=Bota"
    },

    {
        id: 8,
        nome: "Bota Casual",
        categoria: "bota",
        preco: 279.90,
        desconto: 0,
        imagem: "https://placehold.co/400x400/eeeeee/222222?text=Bota+Casual"
    }

];


/* =================================
   CONFIGURAÇÕES DO CARRINHO
================================= */

let carrinho = JSON.parse(
    localStorage.getItem("carrinhoShoeStore") || "[]"
);


/* =================================
   ELEMENTOS DO HTML
================================= */

const listaProdutos =
    document.getElementById("lista-produtos");

const itensCarrinho =
    document.getElementById("itens-carrinho");

const totalElemento =
    document.getElementById("total");


/* =================================
   FORMATAÇÃO DE PREÇO
================================= */

function formatarPreco(valor) {

    return valor.toLocaleString("pt-BR", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });

}


/* =================================
   EXIBIR PRODUTOS
================================= */

function mostrarProdutos(categoria = "todos") {

    listaProdutos.innerHTML = "";

    const filtrados = produtos.filter(produto => {

        return categoria === "todos" ||
               produto.categoria === categoria;

    });


    filtrados.forEach(produto => {

        const precoFinal =
            produto.preco -
            (produto.preco * produto.desconto / 100);

        const card = document.createElement("div");

        card.className = "produto";


        card.innerHTML = `

            ${produto.desconto > 0
                ? `<span class="desconto">
                    ${produto.desconto}% OFF
                   </span>`
                : ""
            }

            <img src="${produto.imagem}"
                 alt="${produto.nome}">

            <h3>${produto.nome}</h3>

            ${produto.desconto > 0
                ? `<p class="preco-antigo">
                    R$ ${formatarPreco(produto.preco)}
                   </p>`
                : ""
            }

            <p class="preco">
                R$ ${formatarPreco(precoFinal)}
            </p>

            <label>Numeração:</label>

            <select class="tamanho">

                <option value="35">35</option>
                <option value="36">36</option>
                <option value="37">37</option>
                <option value="38">38</option>
                <option value="39">39</option>
                <option value="40">40</option>
                <option value="41">41</option>
                <option value="42">42</option>
                <option value="43">43</option>
                <option value="44">44</option>

            </select>

            <button class="comprar"
                    data-id="${produto.id}">

                Adicionar ao carrinho

            </button>

        `;


        listaProdutos.appendChild(card);

    });

}


/* =================================
   FILTRO DAS ABAS
================================= */

document.querySelectorAll(".aba").forEach(botao => {

    botao.addEventListener("click", () => {

        document.querySelectorAll(".aba").forEach(aba => {

            aba.classList.remove("ativa");

        });

        botao.classList.add("ativa");

        mostrarProdutos(botao.dataset.categoria);

    });

});


/* =================================
   ADICIONAR AO CARRINHO
================================= */

listaProdutos.addEventListener("click", evento => {

    if (!evento.target.classList.contains("comprar")) {
        return;
    }

    const id = Number(evento.target.dataset.id);

    const produto = produtos.find(p => p.id === id);

    const card = evento.target.closest(".produto");

    const tamanho = card.querySelector(".tamanho").value;

    const precoFinal =
        produto.preco -
        (produto.preco * produto.desconto / 100);


    const itemExistente = carrinho.find(item =>
        item.id === id && item.tamanho === tamanho
    );


    if (itemExistente) {

        itemExistente.quantidade++;

    } else {

        carrinho.push({

            id: produto.id,
            nome: produto.nome,
            preco: precoFinal,
            tamanho: tamanho,
            quantidade: 1

        });

    }


    atualizarCarrinho();

    alert("Produto adicionado ao carrinho!");

});


/* =================================
   ATUALIZAR CARRINHO
================================= */

function atualizarCarrinho() {

    itensCarrinho.innerHTML = "";

    if (carrinho.length === 0) {

        itensCarrinho.innerHTML =
            "<p>Seu carrinho está vazio.</p>";

    }


    carrinho.forEach((item, indice) => {

        const elemento = document.createElement("div");

        elemento.className = "item-carrinho";


        const informacao = document.createElement("span");

        informacao.textContent =
            `${item.nome} | Nº ${item.tamanho} | ` +
            `${item.quantidade}x | R$ ` +
            formatarPreco(item.preco * item.quantidade);


        const remover = document.createElement("button");

        remover.textContent = "Remover";

        remover.addEventListener("click", () => {

            carrinho.splice(indice, 1);

            atualizarCarrinho();

        });


        elemento.append(informacao, remover);

        itensCarrinho.appendChild(elemento);

    });


    const total = carrinho.reduce((soma, item) => {

        return soma + item.preco * item.quantidade;

    }, 0);


    totalElemento.textContent = formatarPreco(total);


    // Salvar carrinho no navegador
    localStorage.setItem(
        "carrinhoShoeStore",
        JSON.stringify(carrinho)
    );

}


/* =================================
   FINALIZAR COMPRA
================================= */

document.getElementById("finalizar")
.addEventListener("click", () => {

    if (carrinho.length === 0) {

        alert("Seu carrinho está vazio!");

        return;

    }

    const total = carrinho.reduce((soma, item) => {

        return soma + item.preco * item.quantidade;

    }, 0);


    let mensagem = "PEDIDO SHOE STORE\n\n";

    carrinho.forEach(item => {

        mensagem +=
            `${item.nome} - Nº ${item.tamanho}\n` +
            `Quantidade: ${item.quantidade}\n` +
            `Subtotal: R$ ${formatarPreco(
                item.preco * item.quantidade
            )}\n\n`;

    });


    mensagem += `TOTAL: R$ ${formatarPreco(total)}`;


    alert(mensagem);

});


/* =================================
   INICIALIZAÇÃO
================================= */

mostrarProdutos();

atualizarCarrinho();