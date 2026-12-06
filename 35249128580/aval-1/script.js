// Lista de produtos — armazenada em um array
let produtos = [];
let codigoEdicao = null;

// Gera código automático com base no tamanho do array
function gerarCodigo() {
    return produtos.length + 1;
}

// Valida os dados do produto
function validarProduto(descricao, quantidade, valor) {
    if (descricao.length < 5) {
        return "A descrição deve ter no mínimo 5 caracteres!";
    }
    if (quantidade < 0) {
        return "A quantidade não pode ser negativa!";
    }
    if (valor < 0) {
        return "O valor não pode ser negativo!";
    }
    return null; // Sem erros
}

// Adiciona novo produto usando push()
function adicionarProduto(descricao, quantidade, valor) {
    const erro = validarProduto(descricao, quantidade, valor);
    if (erro) {
        alert(erro);
        return false;
    }

    const novoProduto = {
        codigo: gerarCodigo(),
        descricao: descricao,
        quantidade: parseInt(quantidade),
        valor: parseFloat(valor)
    };

    produtos.push(novoProduto);
    listarProdutos();
    return true;
}

// Busca produto pelo código usando find()
function buscarProdutoPeloCodigo(codigo) {
    return produtos.find(produto => produto.codigo === codigo);
}

// Atualiza produto: valor substitui, quantidade é SOMADA
function atualizarProduto(produto, novaQuantidade, novoValor) {
    if (novaQuantidade && novaQuantidade !== "") {
        produto.quantidade += parseInt(novaQuantidade); // SOMA
    }
    if (novoValor && novoValor !== "") {
        produto.valor = parseFloat(novoValor); // SUBSTITUI
    }
    listarProdutos();
}

// Exclui produto
function excluirProdutoPeloCodigo(codigo) {
    const indice = produtos.findIndex(p => p.codigo === codigo);
    if (indice !== -1) {
        produtos.splice(indice, 1);
        listarProdutos();
        return true;
    }
    return false;
}

// Lista todos os produtos
function listarProdutos() {
    const lista = document.getElementById("listaProdutos");
    const total = document.getElementById("totalProdutos");
    
    if (produtos.length === 0) {
        lista.innerHTML = "<p>Nenhum produto cadastrado.</p>";
        total.textContent = "0";
        return;
    }

    lista.innerHTML = produtos.map(produto => `
        <div class="produto-item">
            <strong>Código:</strong> ${produto.codigo} — 
            <strong>${produto.descricao}</strong><br>
            Quantidade em estoque: ${produto.quantidade} unidades<br>
            Valor: R$ ${produto.valor.toFixed(2)}
        </div>
    `).join("");

    total.textContent = produtos.length;
}

// ========== EVENTOS DA INTERFACE ==========

// Cadastro
document.getElementById("formProduto").addEventListener("submit", function(e) {
    e.preventDefault();
    
    const descricao = document.getElementById("descricao").value;
    const quantidade = document.getElementById("quantidade").value;
    const valor = document.getElementById("valor").value;

    if (adicionarProduto(descricao, quantidade, valor)) {
        this.reset();
    }
});

// Buscar produto
function buscarProduto() {
    const codigo = parseInt(document.getElementById("buscarCodigo").value);
    const resultado = document.getElementById("resultadoBusca");
    
    const produto = buscarProdutoPeloCodigo(codigo);
    
    if (produto) {
        resultado.innerHTML = `
            <p class="sucesso">✅ Produto encontrado!</p>
            <div class="produto-item">
                <strong>${produto.descricao}</strong><br>
                Quantidade: ${produto.quantidade}<br>
                Valor: R$ ${produto.valor.toFixed(2)}
            </div>
        `;
        
        // Preenche seção de edição
        codigoEdicao = codigo;
        document.getElementById("editarCodigo").textContent = codigo;
        document.getElementById("editarSection").style.display = "block";
    } else {
        resultado.innerHTML = `<p class="erro">❌ Produto não encontrado!</p>`;
        document.getElementById("editarSection").style.display = "none";
        codigoEdicao = null;
    }
}

// Salvar edição
document.getElementById("formEditar").addEventListener("submit", function(e) {
    e.preventDefault();
    if (!codigoEdicao) return;
    
    const produto = buscarProdutoPeloCodigo(codigoEdicao);
    const novaQuantidade = document.getElementById("novaQuantidade").value;
    const novoValor = document.getElementById("novoValor").value;
    
    atualizarProduto(produto, novaQuantidade, novoValor);
    
    // Limpa e esconde formulário
    this.reset();
    document.getElementById("editarSection").style.display = "none";
    codigoEdicao = null;
    document.getElementById("resultadoBusca").innerHTML = `<p class="sucesso">✅ Produto atualizado!</p>`;
    document.getElementById("buscarCodigo").value = "";
});

// Excluir produto
function excluirProduto() {
    if (!codigoEdicao) return;
    
    if (confirm("Tem certeza que deseja excluir este produto?")) {
        excluirProdutoPeloCodigo(codigoEdicao);
        document.getElementById("editarSection").style.display = "none";
        codigoEdicao = null;
        document.getElementById("resultadoBusca").innerHTML = `<p class="sucesso">✅ Produto excluído!</p>`;
        document.getElementById("buscarCodigo").value = "";
    }
}

// Inicializar
listarProdutos();