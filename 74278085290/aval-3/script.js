var KEY='controle-imc-v1',S={people:[],sel:null},conf=null,ed=false;
try{var raw=localStorage.getItem(KEY);if(raw)S=JSON.parse(raw)}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
var $=function(i){return document.getElementById(i)};
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
var CL=[[18.5,'Abaixo do peso'],[25,'Peso normal'],[30,'Sobrepeso'],[35,'Obesidade grau I'],[40,'Obesidade grau II'],[999,'Obesidade grau III']];
function cls(v){for(var i=0;i<CL.length;i++)if(v<CL[i][0])return{i:i,l:CL[i][1],c:'var(--c'+i+')'}}
function imc(w,h){return w/Math.pow(h/100,2)}
function f(n,d){return n.toFixed(d===undefined?1:d).replace('.',',')}
function dt(s){var p=s.split('-');return p[2]+'/'+p[1]+'/'+p[0]}
function cur(){return S.people.filter(function(p){return p.id===S.sel})[0]}
function sorted(p){return p.records.slice().sort(function(a,b){return a.date<b.date?-1:a.date>b.date?1:0})}
function num(v){return parseFloat(String(v).replace(',','.'))}
function addPerson(){
  var n=$('pn').value.trim(),h=num($('ph').value);
  if(!n||!(h>=50&&h<=250)){$('m1').textContent='Informe o nome e uma altura entre 50 e 250 cm.';return}
  var p={id:'p'+Date.now(),name:n,height:h,goal:num($('pg').value)||null,records:[]};
  S.people.push(p);S.sel=p.id;save();$('pn').value='';$('ph').value='';$('pg').value='';$('m1').textContent='';render()
}
function selP(id){S.sel=id;conf=null;ed=false;render()}
function addRec(){
  var p=cur(),d=$('rd').value,w=num($('rw').value);
  if(!d||!(w>=2&&w<=500)){$('m2').textContent='Informe a data e um peso entre 2 e 500 kg.';return}
  p.records.push({id:'r'+Date.now(),date:d,weight:w,note:$('rn').value.trim()});save();render()
}
function ask(k,fn){if(conf===k){conf=null;fn()}else{conf=k;render()}}
function delRec(id){ask('r'+id,function(){var p=cur();p.records=p.records.filter(function(r){return r.id!==id});save();render()})}
function delPerson(id){ask('p'+id,function(){S.people=S.people.filter(function(p){return p.id!==id});S.sel=S.people.length?S.people[0].id:null;save();render()})}
function chart(p,rs){
  var W=640,H=230,L=34,R=10,T=10,B=26,vals=rs.map(function(r){return imc(r.weight,p.height)});
  var lo=Math.min(15,Math.floor(Math.min.apply(0,vals))-1),hi=Math.max(40,Math.ceil(Math.max.apply(0,vals))+1);
  var y=function(v){return T+(hi-v)/(hi-lo)*(H-T-B)};
  var s='<svg viewBox="0 0 '+W+' '+H+'" width="100%" role="img" aria-label="Evolução do IMC">';
  var edges=[lo,18.5,25,30,35,40,hi];
  for(var i=0;i<6;i++){var a=Math.max(edges[i],lo),b=Math.min(edges[i+1],hi);if(b>a)s+='<rect x="'+L+'" y="'+y(b)+'" width="'+(W-L-R)+'" height="'+(y(a)-y(b))+'" fill="var(--c'+i+')" opacity=".16"/>'}
  [18.5,25,30,35,40].forEach(function(e){if(e>lo&&e<hi)s+='<line x1="'+L+'" x2="'+(W-R)+'" y1="'+y(e)+'" y2="'+y(e)+'" stroke="var(--bd)" stroke-dasharray="3 3"/><text x="4" y="'+(y(e)+4)+'">'+f(e)+'</text>'});
  var x=function(i){return rs.length===1?(L+W-R)/2:L+16+i*(W-L-R-32)/(rs.length-1)};
  var pts=vals.map(function(v,i){return x(i)+','+y(v)}).join(' ');
  if(rs.length>1)s+='<polyline points="'+pts+'" fill="none" stroke="var(--ac)" stroke-width="2.5"/>';
  vals.forEach(function(v,i){s+='<circle cx="'+x(i)+'" cy="'+y(v)+'" r="5" fill="'+cls(v).c+'" stroke="var(--card)" stroke-width="2"><title>'+dt(rs[i].date)+': IMC '+f(v)+'</title></circle>';
    if(rs.length<=8||i%Math.ceil(rs.length/8)===0)s+='<text x="'+x(i)+'" y="'+(H-8)+'" text-anchor="middle">'+dt(rs[i].date).slice(0,5)+'</text>'});
  return s+'</svg>'
}
function toggleEd(){ed=!ed;conf=null;render()}
function editForm(p){return '<div class="row"><div><label for="en">Nome</label><input id="en" maxlength="60" value="'+esc(p.name)+'"></div><div><label for="eh">Altura (cm)</label><input id="eh" type="number" step="0.1" value="'+p.height+'"></div></div><label for="eg">Meta de peso (kg)</label><input id="eg" type="number" step="0.1" value="'+(p.goal||'')+'"><button class="p" onclick="saveEd()">Salvar alterações</button><div class="msg" id="m4"></div>'}
function saveEd(){var p=cur(),n=$('en').value.trim(),h=num($('eh').value),g=num($('eg').value);
  if(!n||!(h>=50&&h<=250)){$('m4').textContent='Informe o nome e uma altura entre 50 e 250 cm.';return}
  p.name=n;p.height=h;p.goal=g>=2&&g<=500?g:null;ed=false;save();render()}
function goalCard(p,a,z){
  if(!p.goal)return '';
  var d=z.weight-p.goal,t=a.weight-p.goal,pct=Math.abs(t)<0.05?100:Math.max(0,Math.min(100,(a.weight-z.weight)/t*100));
  var txt=Math.abs(d)<0.05?'Meta atingida':f(Math.abs(d))+' kg '+(d>0?'a perder':'a ganhar');
  return '<div class="stat"><span>Meta: '+f(p.goal)+' kg</span><b style="font-size:1.1rem">'+txt+'</b><div style="height:6px;background:var(--bd);border-radius:9px;margin:6px 0"><div style="height:6px;width:'+pct+'%;background:var(--ac);border-radius:9px"></div></div><span>'+f(pct,0)+'% do caminho</span></div>'}
function rateCard(a,z){
  var days=(new Date(z.date)-new Date(a.date))/864e5,txt='–';
  if(days>=7){var r=(z.weight-a.weight)/days*7;txt=(r>0?'+':'')+f(r,2)+' kg'}
  return '<div class="stat"><span>Ritmo médio</span><b>'+txt+'</b><span>por semana (mínimo 7 dias de histórico)</span></div>'}
function mkBackup(){$('bk').value=JSON.stringify(S);$('bk').select();$('m3').textContent='Backup gerado. Copie todo o texto acima e guarde em um lugar seguro.'}
function restore(){
  try{var o=JSON.parse($('bk').value);if(!o||!Array.isArray(o.people))throw 0;
    S={people:o.people,sel:o.people.length?o.people[0].id:null};save();render();$('m3').textContent='Backup restaurado.'}
  catch(e){$('m3').textContent='Texto inválido. Cole o backup completo gerado por este sistema.'}}
function render(){
  var pl=$('people');
  pl.innerHTML=S.people.length?S.people.map(function(p){
    var rs=sorted(p),last=rs[rs.length-1],b=last?cls(imc(last.weight,p.height)):null;
    return '<button class="person'+(p.id===S.sel?' on':'')+'" onclick="selP(\''+p.id+'\')"><span>'+esc(p.name)+'<small>'+f(p.height,0)+' cm · '+rs.length+' registro(s)</small></span>'+(b?'<span class="badge" style="background:'+b.c+'">'+f(imc(last.weight,p.height))+'</span>':'')+'</button>'
  }).join(''):'<div class="empty">Nenhuma pessoa cadastrada ainda. Use o formulário abaixo.</div>';
  var p=cur(),d=$('detail');
  if(!p){d.innerHTML='<section><div class="empty">Cadastre uma pessoa para começar a registrar pesagens.</div></section>';return}
  var rs=sorted(p),h2=Math.pow(p.height/100,2),last=rs[rs.length-1],first=rs[0];
  var cards='';
  if(last){var v=imc(last.weight,p.height),c=cls(v),dif=last.weight-first.weight;
    cards='<div class="cards"><div class="stat"><span>IMC atual</span><b>'+f(v)+'</b><span class="badge" style="background:'+c.c+'">'+c.l+'</span></div>'+
    '<div class="stat"><span>Peso atual</span><b>'+f(last.weight)+' kg</b><span>em '+dt(last.date)+'</span></div>'+
    '<div class="stat"><span>Variação total</span><b>'+(dif>0?'+':'')+f(dif)+' kg</b><span>desde '+dt(first.date)+'</span></div>'+
    '<div class="stat"><span>Faixa de peso normal</span><b>'+f(18.5*h2)+'–'+f(24.9*h2)+'</b><span>kg, para '+f(p.height,0)+' cm</span></div>'+goalCard(p,first,last)+rateCard(first,last)+'</div>'}
  var tbl='<div class="empty">Sem pesagens. Registre a primeira acima.</div>';
  if(rs.length){tbl='<div class="scroll"><table><tr><th>Data</th><th>Peso</th><th>IMC</th><th>Classificação</th><th>Variação</th><th>Observação</th><th></th></tr>'+
    rs.slice().reverse().map(function(r){
      var i=rs.indexOf(r),v=imc(r.weight,p.height),c=cls(v),dv=i>0?r.weight-rs[i-1].weight:null,k='r'+r.id;
      return '<tr><td>'+dt(r.date)+'</td><td>'+f(r.weight)+' kg</td><td>'+f(v)+'</td><td><span class="badge" style="background:'+c.c+'">'+c.l+'</span></td><td>'+(dv===null?'–':(dv>0?'+':'')+f(dv)+' kg')+'</td><td class="n">'+esc(r.note||'')+'</td><td><button class="g d" onclick="delRec(\''+r.id+'\')">'+(conf===k?'Confirmar exclusão':'Excluir')+'</button></td></tr>'}).join('')+'</table></div>'}
  d.innerHTML='<section><div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><h2 style="margin:0">'+esc(p.name)+' · '+f(p.height,0)+' cm</h2><span><button class="g" onclick="toggleEd()">'+(ed?'Cancelar':'Editar')+'</button><button class="g d" onclick="delPerson(\''+p.id+'\')">'+(conf==='p'+p.id?'Confirmar exclusão':'Excluir pessoa')+'</button></span></div>'+(ed?editForm(p):'')+'</section>'+
  (cards?'<section>'+cards+'</section>':'')+
  '<section><h2>Nova pesagem</h2><div class="row"><div><label for="rd">Data</label><input id="rd" type="date" value="'+new Date().toISOString().slice(0,10)+'"></div><div><label for="rw">Peso (kg)</label><input id="rw" type="number" inputmode="decimal" step="0.1" min="2" max="500"></div></div><label for="rn">Observação (opcional)</label><input id="rn" maxlength="80" placeholder="Ex.: após jejum, academia, férias"><button class="p" onclick="addRec()">Registrar pesagem</button><div class="msg" id="m2"></div></section>'+
  (rs.length?'<section><h2>Evolução do IMC</h2>'+chart(p,rs)+'</section>':'')+
  '<section><h2>Histórico</h2>'+tbl+'</section>'
}
render();