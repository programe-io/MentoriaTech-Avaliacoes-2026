(function(){
var KEY="estoque-v1", S={items:[],moves:[],sales:[],seeded:false};
try{var r=localStorage.getItem(KEY);if(r)S=JSON.parse(r)}catch(e){}
S.sales=S.sales||[];S.items.forEach(function(i){if(typeof i.cost!=="number")i.cost=0});
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
var brl=new Intl.NumberFormat("pt-BR",{style:"currency",currency:"BRL"});
var $=function(id){return document.getElementById(id)};
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function uid(){return Date.now().toString(36)+Math.random().toString(36).slice(2,6)}
function now(){return new Date().toISOString()}
function fdate(iso){return new Date(iso).toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"})}

if(!S.seeded&&!S.items.length){
  S.seeded=true;
  [["Parafuso sextavado 6mm","FER-001","Ferragens",240,100,0.35,0.18],
   ["Fita isolante 20m","ELE-014","Elétrica",18,20,6.9,3.8],
   ["Luva de proteção M","EPI-007","Segurança",0,10,12.5,7],
   ["Cabo flexível 2,5mm (rolo)","ELE-020","Elétrica",32,10,189.9,120],
   ["Tinta acrílica branca 18L","PIN-003","Pintura",6,5,329,230]
  ].forEach(function(a){S.items.push({id:uid(),name:a[0],sku:a[1],cat:a[2],qty:a[3],min:a[4],price:a[5],cost:a[6]})});
  save();
}

function status(it){return it.qty<=0?"out":(it.qty<=it.min?"low":"ok")}

function render(){
  var tq=$("q").value.trim().toLowerCase(), f=$("flt").value;
  var tot=0,val=0,low=0;
  S.items.forEach(function(i){tot+=i.qty;val+=i.qty*i.cost;if(status(i)!=="ok")low++});
  $("stats").innerHTML=
   '<div class="stat"><b>'+S.items.length+'</b><span>Produtos cadastrados</span></div>'+
   '<div class="stat"><b>'+tot.toLocaleString("pt-BR")+'</b><span>Unidades em estoque</span></div>'+
   '<div class="stat"><b>'+brl.format(val)+'</b><span>Valor em estoque (custo)</span></div>'+
   '<div class="stat'+(low?' alert':'')+'"><b>'+low+'</b><span>Precisam de reposição</span></div>';
  var list=S.items.filter(function(i){
    var st=status(i);
    if(f==="low"&&st!=="low")return false;
    if(f==="out"&&st!=="out")return false;
    return !tq||(i.name+" "+i.sku+" "+i.cat).toLowerCase().indexOf(tq)>-1;
  }).sort(function(a,b){return a.name.localeCompare(b.name,"pt-BR")});
  if(!list.length){
    $("rows").innerHTML='<tr><td colspan="6" class="empty">'+(S.items.length?"Nenhum produto encontrado com esse filtro.":"Nenhum produto ainda. Clique em Novo produto para começar.")+'</td></tr>';
  }else{
    $("rows").innerHTML=list.map(function(i){
      var st=status(i), pct=Math.min(100,Math.round(i.qty/Math.max(i.min*3,1)*100));
      var label=st==="out"?"Sem estoque":st==="low"?"Baixo":"";
      return '<tr class="'+st+'"><td>'+esc(i.name)+'<div class="sku">'+esc(i.sku||"Sem código")+'</div></td>'+
      '<td>'+esc(i.cat||"—")+'</td>'+
      '<td class="n"><div class="q"><span class="tag">'+label+'</span><span class="meter"><i style="width:'+pct+'%"></i></span><b>'+i.qty+'</b></div><div class="sku">mínimo '+i.min+'</div></td>'+
      '<td class="n">'+brl.format(i.price)+'<div class="sku">margem '+(i.price>0&&i.cost>0?Math.round((i.price-i.cost)/i.price*100)+'%':'—')+'</div></td><td class="n">'+brl.format(i.cost)+'</td>'+
      '<td><div class="acts"><button class="sm" data-a="in" data-id="'+i.id+'">Entrada</button><button class="sm" data-a="out" data-id="'+i.id+'">Saída</button><button class="sm" data-a="edit" data-id="'+i.id+'">Editar</button></div></td></tr>';
    }).join("");
  }
  var h=S.moves.slice(0,30);
  $("hist").innerHTML=h.length?h.map(function(m){
    return '<li><span class="d">'+fdate(m.at)+'</span><span class="'+(m.type==="in"?"in":"outc")+'">'+(m.type==="in"?"+":"−")+m.qty+'</span><span>'+esc(m.name)+(m.note?' <span class="sku">— '+esc(m.note)+'</span>':'')+'</span></li>';
  }).join(""):'<li class="empty" style="display:block">Nenhuma movimentação registrada.</li>';
  renderSales();
}

var view="est";
function isToday(iso){return new Date(iso).toDateString()===new Date().toDateString()}
function renderSales(){
  var td=S.sales.filter(function(x){return isToday(x.at)}),rev=0,pr=0;
  td.forEach(function(x){rev+=x.total;pr+=x.profit});
  $("vstats").innerHTML='<div class="stat"><b>'+td.length+'</b><span>Vendas hoje</span></div>'+
   '<div class="stat"><b>'+brl.format(rev)+'</b><span>Faturamento hoje</span></div>'+
   '<div class="stat"><b>'+brl.format(pr)+'</b><span>Lucro hoje</span></div>'+
   '<div class="stat"><b>'+brl.format(td.length?rev/td.length:0)+'</b><span>Ticket médio hoje</span></div>';
  $("slist").innerHTML=S.sales.length?S.sales.slice(0,40).map(function(x){
    return '<div class="sale"><div class="top"><b>'+fdate(x.at)+' · '+esc(x.pay)+'</b><b>'+brl.format(x.total)+'</b></div>'+
    '<div class="sku">'+x.items.map(function(i){return i.qty+"× "+esc(i.name)}).join(", ")+'</div>'+
    '<div class="sku">Lucro '+brl.format(x.profit)+'</div>'+
    '<div class="acts" style="justify-content:flex-start;margin-top:6px"><button class="sm danger" data-sid="'+x.id+'">Cancelar venda</button></div></div>';
  }).join(""):'<div class="empty">Nenhuma venda registrada. Clique em Nova venda para começar.</div>';
}
function saleModal(){
  var cart=[];
  function draw(){
    var tot=0;cart.forEach(function(c){tot+=c.qty*c.price});
    $("cartbox").innerHTML=cart.length?'<ul class="cart">'+cart.map(function(c,k){
      return '<li><span>'+c.qty+'× '+esc(c.name)+'</span><span>'+brl.format(c.qty*c.price)+' <button class="sm" data-rm="'+k+'">Remover</button></span></li>'}).join("")+'</ul>':'<p class="sku" style="margin:0 0 12px">Nenhum item na venda ainda.</p>';
    $("ctot").textContent=brl.format(tot);
  }
  var opts=S.items.filter(function(i){return i.qty>0}).map(function(i){return '<option value="'+i.id+'">'+esc(i.name)+' ('+i.qty+' · '+brl.format(i.price)+')</option>'}).join("");
  if(!opts){open('<h3>Nova venda</h3><p>Não há produtos com estoque. Registre uma entrada primeiro.</p><div class="mact"><button id="cx">Fechar</button></div>');$("cx").onclick=close;return}
  open('<h3>Nova venda</h3><div class="row2"><div class="f" style="grid-column:1/3"><label for="sp">Produto</label><select id="sp">'+opts+'</select></div></div>'+
   '<div class="row2"><div class="f"><label for="sq">Quantidade</label><input id="sq" inputmode="numeric" value="1"></div><div class="f"><label>&nbsp;</label><button id="sa">Adicionar item</button></div></div>'+
   '<div id="cartbox"></div><div class="tot"><span>Total</span><span id="ctot"></span></div>'+
   '<div class="f"><label for="sy">Forma de pagamento</label><select id="sy"><option>Dinheiro</option><option>Pix</option><option>Cartão de débito</option><option>Cartão de crédito</option></select></div>'+
   '<p class="err" id="err"></p><div class="mact"><button id="cx">Cancelar</button><button class="pri" id="ok">Finalizar venda</button></div>');
  draw();
  $("cx").onclick=close;
  $("sa").onclick=function(){
    var it=S.items.filter(function(x){return x.id===$("sp").value})[0],q=Math.round(num($("sq").value));
    if(!it||isNaN(q)||q<=0)return $("err").textContent="Informe uma quantidade maior que zero.";
    var ex=cart.filter(function(c){return c.id===it.id})[0],have=ex?ex.qty:0;
    if(have+q>it.qty)return $("err").textContent="Só há "+it.qty+" unidades de "+it.name+" em estoque.";
    $("err").textContent="";
    if(ex)ex.qty+=q;else cart.push({id:it.id,name:it.name,qty:q,price:it.price,cost:it.cost});
    draw();
  };
  $("cartbox").addEventListener("click",function(e){var b=e.target.closest("[data-rm]");if(b){cart.splice(+b.dataset.rm,1);draw()}});
  $("ok").onclick=function(){
    if(!cart.length)return $("err").textContent="Adicione pelo menos um item.";
    var total=0,profit=0,at=now();
    cart.forEach(function(c){
      var it=S.items.filter(function(x){return x.id===c.id})[0];if(it)it.qty-=c.qty;
      total+=c.qty*c.price;profit+=c.qty*(c.price-c.cost);
      S.moves.unshift({at:at,type:"out",qty:c.qty,name:c.name,note:"Venda"});
    });
    S.sales.unshift({id:uid(),at:at,items:cart,total:total,profit:profit,pay:$("sy").value});
    S.moves=S.moves.slice(0,200);save();close();render();
  };
}
$("nova").onclick=saleModal;
$("slist").addEventListener("click",function(e){
  var b=e.target.closest("[data-sid]");if(!b)return;
  if(b.dataset.armed!=="1"){b.dataset.armed="1";b.textContent="Confirmar cancelamento";return}
  var sale=S.sales.filter(function(x){return x.id===b.dataset.sid})[0];if(!sale)return;
  sale.items.forEach(function(c){
    var it=S.items.filter(function(x){return x.id===c.id})[0];
    if(it)it.qty+=c.qty;
    S.moves.unshift({at:now(),type:"in",qty:c.qty,name:c.name,note:"Venda cancelada"});
  });
  S.sales=S.sales.filter(function(x){return x.id!==sale.id});save();render();
});
document.querySelector(".tabs").addEventListener("click",function(e){
  var b=e.target.closest(".tab");if(!b)return;view=b.dataset.v;
  document.querySelectorAll(".tab").forEach(function(t){t.classList.toggle("on",t===b)});
  $("vest").hidden=view!=="est";$("vven").hidden=view!=="ven";
});

function close(){$("modal").innerHTML=""}
function open(html){
  $("modal").innerHTML='<div class="ov" id="ov"><div class="modal" role="dialog" aria-modal="true">'+html+'</div></div>';
  $("ov").addEventListener("mousedown",function(e){if(e.target.id==="ov")close()});
  var first=$("modal").querySelector("input");if(first)first.focus();
}
function num(v){var n=parseFloat(String(v).replace(",","."));return isNaN(n)?NaN:n}

function productModal(id){
  var it=id?S.items.filter(function(x){return x.id===id})[0]:null;
  var v=it||{name:"",sku:"",cat:"",qty:0,min:0,price:0,cost:0};
  open('<h3>'+(it?"Editar produto":"Novo produto")+'</h3>'+
   '<div class="f"><label for="fn">Nome</label><input id="fn" value="'+esc(v.name)+'"></div>'+
   '<div class="row2"><div class="f"><label for="fs">Código</label><input id="fs" value="'+esc(v.sku)+'"></div>'+
   '<div class="f"><label for="fc">Categoria</label><input id="fc" value="'+esc(v.cat)+'"></div></div>'+
   '<div class="row2">'+(it?'':'<div class="f"><label for="fq">Quantidade inicial</label><input id="fq" inputmode="numeric" value="0"></div>')+
   '<div class="f"><label for="fm">Estoque mínimo</label><input id="fm" inputmode="numeric" value="'+v.min+'"></div>'+
   '</div><div class="row2"><div class="f"><label for="fk">Custo unitário (R$)</label><input id="fk" inputmode="decimal" value="'+String(v.cost||0).replace(".",",")+'"></div>'+
   '<div class="f"><label for="fp">Preço de venda (R$)</label><input id="fp" inputmode="decimal" value="'+String(v.price).replace(".",",")+'"></div></div>'+
   '<p class="err" id="err"></p><div class="mact">'+
   (it?'<button class="danger" id="del">Excluir produto</button>':'')+
   '<button id="cx">Cancelar</button><button class="pri" id="ok">Salvar produto</button></div>');
  $("cx").onclick=close;
  if(it){var armed=false;$("del").onclick=function(){
    if(!armed){armed=true;this.textContent="Confirmar exclusão";return}
    S.items=S.items.filter(function(x){return x.id!==id});save();close();render();
  }}
  $("ok").onclick=function(){
    var name=$("fn").value.trim(), min=num($("fm").value), price=num($("fp").value), cost=num($("fk").value), qty=it?it.qty:num($("fq").value);
    if(!name)return $("err").textContent="Informe o nome do produto.";
    if(isNaN(min)||min<0||isNaN(price)||price<0||isNaN(cost)||cost<0||isNaN(qty)||qty<0)return $("err").textContent="Use apenas números iguais ou maiores que zero.";
    if(it){it.name=name;it.sku=$("fs").value.trim();it.cat=$("fc").value.trim();it.min=Math.round(min);it.price=price;it.cost=cost}
    else{var n={id:uid(),name:name,sku:$("fs").value.trim(),cat:$("fc").value.trim(),qty:Math.round(qty),min:Math.round(min),price:price,cost:cost};
      S.items.push(n);if(n.qty>0)S.moves.unshift({at:now(),type:"in",qty:n.qty,name:n.name,note:"Estoque inicial"})}
    save();close();render();
  };
}

function moveModal(id,type){
  var it=S.items.filter(function(x){return x.id===id})[0];if(!it)return;
  var isIn=type==="in";
  open('<h3>'+(isIn?"Registrar entrada":"Registrar saída")+'</h3><p class="sub" style="margin-bottom:12px">'+esc(it.name)+' · em estoque: '+it.qty+'</p>'+
   '<div class="f"><label for="mq">Quantidade</label><input id="mq" inputmode="numeric" value="1"></div>'+
   '<div class="f"><label for="mn">Observação (opcional)</label><input id="mn" placeholder="'+(isIn?"Ex.: compra, devolução":"Ex.: venda, uso interno")+'"></div>'+
   '<p class="err" id="err"></p><div class="mact"><button id="cx">Cancelar</button><button class="pri" id="ok">'+(isIn?"Registrar entrada":"Registrar saída")+'</button></div>');
  $("cx").onclick=close;
  $("ok").onclick=function(){
    var q=Math.round(num($("mq").value));
    if(isNaN(q)||q<=0)return $("err").textContent="Informe uma quantidade maior que zero.";
    if(!isIn&&q>it.qty)return $("err").textContent="Saída maior que o estoque atual ("+it.qty+").";
    it.qty+=isIn?q:-q;
    S.moves.unshift({at:now(),type:type,qty:q,name:it.name,note:$("mn").value.trim()});
    S.moves=S.moves.slice(0,200);save();close();render();
  };
}

$("add").onclick=function(){productModal()};
$("q").oninput=render;$("flt").onchange=render;
$("rows").addEventListener("click",function(e){
  var b=e.target.closest("button");if(!b)return;
  if(b.dataset.a==="edit")productModal(b.dataset.id);else moveModal(b.dataset.id,b.dataset.a);
});
document.addEventListener("keydown",function(e){if(e.key==="Escape")close()});
render();
})();