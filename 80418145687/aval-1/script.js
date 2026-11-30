
const form = document.getElementById("formAbastecimento");
const combustivel = document.getElementById("combustivel");
const litros = document.getElementById("litros");
const preco = document.getElementById("preco");
const valorTotal = document.getElementById("valorTotal");
const historico = document.getElementById("historico");

// Estoque inicial
let estoque = {
    Gasolina: 10000,
    Etanol: 10000,
    Diesel: 10000
};

// Controle das vendas
let totalVendas = 0;
let totalLitros = 0;
let totalAbastecimentos = 0;

// Formatação de valores em reais
function formatarMoeda(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

// Atualiza o cálculo automaticamente
function calcularTotal() {
    const quantidade = Number(litros.value);
    const valorLitro = Number(preco.value);

    if (quantidade > 0 && valorLitro > 0) {
        const total = quantidade * valorLitro;
        valorTotal.textContent = formatarMoeda(total);
    } else {
        valorTotal.textContent = "R$ 0,00";
    }
}

litros.addEventListener("input", calcularTotal);
preco.addEventListener("input", calcularTotal);

// Atualiza o estoque na tela
function atualizarEstoque() {
    document.getElementById("estoqueGasolina").textContent =
        estoque.Gasolina.toFixed(2) + " L";

    document.getElementById("estoqueEtanol").textContent =
        estoque.Etanol.toFixed(2) + " L";

    document.getElementById("estoqueDiesel").textContent =
        estoque.Diesel.toFixed(2) + " L";
}

// Atualiza os indicadores de venda
function atualizarPainel() {
    document.getElementById("totalVendas").textContent =
        formatarMoeda(totalVendas);

    document.getElementById("litrosVendidos").textContent =
        totalLitros.toFixed(2) + " L";

    document.getElementById("totalAbastecimentos").textContent =
        totalAbastecimentos;
}

// Registra um abastecimento
form.addEventListener("submit", function(event) {
    event.preventDefault();

    const tipo = combustivel.value;
    const quantidade = Number(litros.value);
    const valorLitro = Number(preco.value);
    const total = quantidade * valorLitro;

    // Validar os dados
    if (quantidade <= 0 || valorLitro <= 0) {
        alert("Informe uma quantidade e um preço válidos.");
        return;
    }

    // Verificar estoque
    if (quantidade > estoque[tipo]) {
        alert("Estoque insuficiente para este abastecimento!");
        return;
    }

    // Atualizar estoque e vendas
    estoque[tipo] -= quantidade;
    totalVendas += total;
    totalLitros += quantidade;
    totalAbastecimentos++;

    // Data e hora
    const data = new Date().toLocaleString("pt-BR");

    // Criar linha no histórico
    const linha = document.createElement("tr");

    const dados = [
        tipo,
        quantidade.toFixed(2) + " L",
        formatarMoeda(valorLitro),
        formatarMoeda(total),
        data
    ];

    dados.forEach(function(valor) {
        const celula = document.createElement("td");
        celula.textContent = valor;
        linha.appendChild(celula);
    });

    historico.prepend(linha);

    // Atualizar a interface
    atualizarEstoque();
    atualizarPainel();

    alert("Abastecimento realizado com sucesso!");

    // Limpar formulário
    form.reset();
    valorTotal.textContent = "R$ 0,00";
});

// Inicializar a tela
atualizarEstoque();
atualizarPainel();
