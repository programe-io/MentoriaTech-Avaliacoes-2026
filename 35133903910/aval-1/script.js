let produtos = [];

function validarProduto(desc, qtd, val) {
    let erros = [];
    if (desc.length < 5) erros.push("Descrição precisa ter pelo menos 5 caracteres");
    if (qtd <= 0) erros.push("Quantidade deve ser maior que zero");
    if (val <= 0) erros.push("Valor deve ser maior que zero");
    return erros;
}

function adicionarProduto() {
    let desc = document.getElementById('descricao').value;
    let qtd = parseInt(document.getElementById('quantidade').value);
    let val = parseFloat(document.getElementById('valor').value);
    
    let erros = validarProduto(desc, qtd, val);
    if (erros.length > 0) { alert(erros.join('\n')); return; }
    
    produtos.push({
        codigo: produtos.length + 1,
        descricao: desc,
        quantidade: qtd,
        valor: val
    });
    
    atualizarTela();
    document.getElementById('descricao').value = '';
    document.getElementById('quantidade').value = '';
    document.getElementById('valor').value = '';
}

function atualizarTela() {
    let lista = document.getElementById('listaProdutos');
    if (produtos.length === 0) {
        lista.innerHTML = '<p>Nenhum produto cadastrado.</p>';
        return;
    }
    lista.innerHTML = '';
    produtos.forEach(p => {
        lista.innerHTML += `<p><strong>Código:</strong> ${p.codigo} — ${p.descricao} — Qtd: ${p.quantidade} — R$ ${p.valor.toFixed(2)}</p>`;
    });
}