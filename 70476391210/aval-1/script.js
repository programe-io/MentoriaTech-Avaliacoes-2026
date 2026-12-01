
let estoque = [];

function adicionarRoupa() {
    const nome = document.getElementById("nome").value;
    const tamanho = document.getElementById("tamanho").value;
    const quantidade = Number(document.getElementById("quantidade").value);
    const preco = Number(document.getElementById("preco").value);

    if (
        nome.trim() === "" ||
        tamanho.trim() === "" ||
        document.getElementById("quantidade").value === "" ||
        document.getElementById("preco").value === "" ||
        !Number.isInteger(quantidade) ||
        quantidade < 0 ||
        !Number.isFinite(preco) ||
        preco < 0
    ) {
        alert("Preencha todos os campos corretamente!");
        return;
    }

    const roupa = {
        nome: nome,
        tamanho: tamanho,
        quantidade: quantidade,
        preco: preco
    };

    estoque.push(roupa);

    mostrarEstoque();

    document.getElementById("nome").value = "";
    document.getElementById("tamanho").value = "";
    document.getElementById("quantidade").value = "";
    document.getElementById("preco").value = "";
}

function mostrarEstoque() {
    const lista = document.getElementById("listaEstoque");

    lista.innerHTML = "";

    estoque.forEach((roupa, index) => {
        const linha = document.createElement("tr");

        const dados = [
            roupa.nome,
            roupa.tamanho,
            roupa.quantidade,
            roupa.preco.toLocaleString("pt-BR", {
                style: "currency",
                currency: "BRL"
            })
        ];

        dados.forEach(valor => {
            const coluna = document.createElement("td");
            coluna.textContent = valor;
            linha.appendChild(coluna);
        });

        const colunaAcao = document.createElement("td");
        const botao = document.createElement("button");

        botao.textContent = "Excluir";
        botao.className = "excluir";
        botao.onclick = function() {
            excluirRoupa(index);
        };

        colunaAcao.appendChild(botao);
        linha.appendChild(colunaAcao);

        lista.appendChild(linha);
    });
}

function excluirRoupa(index) {
    estoque.splice(index, 1);
    mostrarEstoque();
}
