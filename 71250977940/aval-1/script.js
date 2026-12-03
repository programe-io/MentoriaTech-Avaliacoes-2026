
let produtos = JSON.parse(localStorage.getItem("estoque")) || [];
let editando = null;

const form = document.getElementById("formProduto");

function salvarDados() {
    localStorage.setItem("estoque", JSON.stringify(produtos));
}

function moeda(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

function atualizarDashboard() {
    document.getElementById("totalProdutos").textContent =
        produtos.length;

    document.getElementById("totalUnidades").textContent =
        produtos.reduce((s, p) => s + p.quantidade, 0);

    document.getElementById("estoqueBaixo").textContent =
        produtos.filter(p => p.quantidade <= p.minimo).length;

    const total = produtos.reduce(
        (s, p) => s + p.quantidade * p.preco, 0
    );

    document.getElementById("valorEstoque").textContent =
        moeda(total);
}

function escapar(texto) {
    return String(texto).replace(/[&<>"']/g, c => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[c]);
}

function renderizar(filtro = "") {
    const lista = document.getElementById("listaProdutos");

    lista.innerHTML = "";

    produtos.forEach((p, index) => {
        if (
            !p.nome.toLowerCase().includes(filtro.toLowerCase()) &&
            !p.categoria.toLowerCase().includes(filtro.toLowerCase())
        ) return;

        const status = p.quantidade <= p.minimo
            ? '<span class="status baixo">Estoque baixo</span>'
            : '<span class="status normal">Normal</span>';

        lista.innerHTML += `
            <tr>
                <td>${escapar(p.nome)}</td>
                <td>${escapar(p.categoria)}</td>
                <td>${p.quantidade}</td>
                <td>${moeda(p.preco)}</td>
                <td>${moeda(p.quantidade * p.preco)}</td>
                <td>${status}</td>
                <td>
                    <button class="btn-entrada" onclick="movimentar(${index}, 'entrada')">+</button>
                    <button class="btn-saida" onclick="movimentar(${index}, 'saida')">-</button>
                    <button class="btn-editar" onclick="editar(${index})">Editar</button>
                    <button class="btn-excluir" onclick="excluir(${index})">Excluir</button>
                </td>
            </tr>
        `;
    });

    atualizarDashboard();
}

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const categoria = document.getElementById("categoria").value.trim();
    const quantidade = Number(document.getElementById("quantidade").value);
    const preco = Number(document.getElementById("preco").value);
    const minimo = Number(document.getElementById("minimo").value);

    if (
        !nome ||
        !categoria ||
        !Number.isInteger(quantidade) ||
        quantidade < 0 ||
        !Number.isFinite(preco) ||
        preco < 0 ||
        !Number.isInteger(minimo) ||
        minimo < 0
    ) {
        alert("Preencha os campos corretamente!");
        return;
    }

    const produto = {
        nome,
        categoria,
        quantidade,
        preco,
        minimo
    };

    if (editando !== null) {
        produtos[editando] = produto;
        editando = null;
    } else {
        produtos.push(produto);
    }

    salvarDados();
    renderizar();
    form.reset();

    document.getElementById("minimo").value = 5;
    document.getElementById("tituloFormulario").textContent =
        "Cadastrar produto";
});

function editar(index) {
    const p = produtos[index];

    document.getElementById("nome").value = p.nome;
    document.getElementById("categoria").value = p.categoria;
    document.getElementById("quantidade").value = p.quantidade;
    document.getElementById("preco").value = p.preco;
    document.getElementById("minimo").value = p.minimo;

    editando = index;

    document.getElementById("tituloFormulario").textContent =
        "Editar produto";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

function excluir(index) {
    if (confirm("Deseja excluir este produto?")) {
        produtos.splice(index, 1);
        salvarDados();
        renderizar();
    }
}

function movimentar(index, tipo) {
    const quantidade = Number(
        prompt("Informe a quantidade:")
    );

    if (!Number.isInteger(quantidade) || quantidade <= 0) {
        alert("Informe uma quantidade válida!");
        return;
    }

    if (tipo === "entrada") {
        produtos[index].quantidade += quantidade;
    } else {
        if (quantidade > produtos[index].quantidade) {
            alert("Estoque insuficiente!");
            return;
        }

        produtos[index].quantidade -= quantidade;
    }

    salvarDados();
    renderizar();
}

document.getElementById("busca").addEventListener("input", function() {
    renderizar(this.value);
});

renderizar();
