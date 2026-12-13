let produtos = JSON.parse(localStorage.getItem('estoque_av1') || '[]');

function adicionar(){
  let nome = document.getElementById('nome').value.trim();
  let categoria = document.getElementById('categoria').value;
  let qtd = parseInt(document.getElementById('qtd').value);
  let preco = parseFloat(document.getElementById('preco').value);
  let minimo = parseInt(document.getElementById('minimo').value) || 5;
  let forn = document.getElementById('forn').value.trim() || 'Sem fornecedor';

  if(!nome || isNaN(qtd) || isNaN(preco)){ alert('Preencha nome, quantidade e preço!'); return; }

  produtos.unshift({id:Date.now(), nome, categoria, qtd, preco, minimo, forn});
  salvar(); limpar(); render();
}

function limpar(){ ['nome','qtd','preco','forn'].forEach(id=>document.getElementById(id).value=''); document.getElementById('minimo').value=5; }
function salvar(){ localStorage.setItem('estoque_av1', JSON.stringify(produtos)); }

function alterarQtd(id, valor){
  let p = produtos.find(x=>x.id===id);
  p.qtd = Math.max(0, p.qtd + valor);
  salvar(); render();
}

function apagar(id){
  if(confirm('Deseja apagar este produto?')){
    produtos = produtos.filter(p=>p.id!==id);
    salvar(); render();
  }
}

function limparTudo(){
  if(confirm('Apagar TODOS os produtos?')){ produtos=[]; salvar(); render(); }
}

function render(){
  let busca = document.getElementById('busca').value.toLowerCase();
  let fCat = document.getElementById('fCat').value;
  let fStatus = document.getElementById('fStatus').value;

  let lista = produtos.filter(p=>{
    let okBusca = p.nome.toLowerCase().includes(busca);
    let okCat = !fCat || p.categoria===fCat;
    let baixo = p.qtd <= p.minimo;
    let okStatus = !fStatus || (fStatus==='baixo' && baixo) || (fStatus==='ok' && !baixo);
    return okBusca && okCat && okStatus;
  });

  document.getElementById('lista').innerHTML = lista.map(p=>{
    let status = p.qtd===0 ? '<span class="badge zerado">Zerado</span>' : p.qtd<=p.minimo ? '<span class="badge baixo">Estoque Baixo</span>' : '<span class="badge ok">Em Estoque</span>';
    return `<tr>
      <td><b>${p.nome}</b><br><small style="color:#64748b">${p.categoria} • ${p.forn}</small></td>
      <td><b>${p.qtd}</b><br><small>Mín: ${p.minimo}</small></td>
      <td>R$ ${p.preco.toFixed(2)}</td>
      <td><b>R$ ${(p.qtd*p.preco).toFixed(2)}</b></td>
      <td>${status}</td>
      <td style="white-space:nowrap">
        <button class="mais" onclick="alterarQtd(${p.id},1)">+1</button>
        <button class="menos" onclick="alterarQtd(${p.id},-1)">-1</button>
        <button class="del" onclick="apagar(${p.id})">Apagar</button>
      </td>
    </tr>`;
  }).join('');

  document.getElementById('vazio').style.display = lista.length ? 'none' : 'block';
  document.getElementById('total').textContent = produtos.length;
  document.getElementById('qtdTotal').textContent = produtos.reduce((s,p)=>s+p.qtd,0);
  document.getElementById('valorTotal').textContent = 'R$ ' + produtos.reduce((s,p)=>s+(p.qtd*p.preco),0).toFixed(2);
  let baixos = produtos.filter(p=>p.qtd<=p.minimo).length;
  document.getElementById('alerta').textContent = baixos;
  let pct = produtos.length ? Math.round(((produtos.length-baixos)/produtos.length)*100) : 0;
  document.getElementById('barra').style.width = pct + '%';
  document.getElementById('pct').textContent = pct + '% em estoque';
}

render();