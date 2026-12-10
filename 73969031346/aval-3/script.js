const CLASSES=[
  {k:"under",n:"Abaixo do peso",max:18.5,c:"--under",t:"Peso abaixo do recomendado. Pode indicar desnutrição ou outras condições; vale avaliação nutricional."},
  {k:"normal",n:"Peso adequado",max:25,c:"--normal",t:"Faixa associada ao menor risco de doenças relacionadas ao peso. Manter hábitos saudáveis."},
  {k:"over",n:"Sobrepeso",max:30,c:"--over",t:"Risco aumentado de hipertensão, diabetes tipo 2 e doenças cardiovasculares. Atenção à alimentação e atividade física."},
  {k:"ob1",n:"Obesidade grau I",max:35,c:"--ob1",t:"Risco moderado de complicações. Recomenda-se acompanhamento médico e nutricional."},
  {k:"ob2",n:"Obesidade grau II",max:40,c:"--ob2",t:"Risco alto de complicações. Acompanhamento profissional é indicado."},
  {k:"ob3",n:"Obesidade grau III",max:Infinity,c:"--ob3",t:"Risco muito alto. Requer acompanhamento médico especializado."}
];
const classify=imc=>CLASSES.find(c=>imc<c.max);
const col=c=>`var(${c.c})`;
const fmt=(n,d=1)=>Number(n).toLocaleString("pt-BR",{minimumFractionDigits:d,maximumFractionDigits:d});
const normH=h=>h>3?h/100:h;
const calc=(p,h)=>p/(h*h);
const esc=s=>String(s).replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[m]));
const today=()=>new Date().toISOString().slice(0,10);
const fdate=d=>d.split("-").reverse().join("/");
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);

const KEY="controle-imc-v1";
let patients=[], selected=null, editing=null, confirmDel=false;
function load(){
  try{const raw=localStorage.getItem(KEY); if(raw){patients=JSON.parse(raw);return}}catch(e){}
  // Exemplos para demonstração
  const ex=(nome,idade,sexo,alt,ms)=>({id:uid(),nome,idade,sexo,altura:alt,exemplo:true,criado:Date.now()-ms.length*1000,medidas:ms.map(([d,p])=>({data:d,peso:p}))});
  patients=[
    ex("Ana Souza (exemplo)",34,"F",1.64,[["2026-09-02",71.8],["2026-10-07",69.9],["2026-11-11",68.2]]),
    ex("Carlos Lima (exemplo)",52,"M",1.78,[["2026-10-15",98.4],["2026-11-20",96.1]]),
    ex("Joana Pereira (exemplo)",67,"F",1.58,[["2026-11-03",52.0]]),
    ex("Rafael Costa (exemplo)",23,"M",1.82,[["2026-12-01",59.5]])
  ];
}
function save(){try{localStorage.setItem(KEY,JSON.stringify(patients))}catch(e){}}
const last=p=>p.medidas[p.medidas.length-1];
const imcOf=p=>calc(last(p).peso,p.altura);

function toast(msg){const t=document.getElementById("toast");t.textContent=msg;t.hidden=false;clearTimeout(toast.t);toast.t=setTimeout(()=>t.hidden=true,2200)}

// Formulário
const $=id=>document.getElementById(id);
function readForm(){
  return {nome:$("fNome").value.trim(),idade:parseInt($("fIdade").value,10),sexo:$("fSexo").value,peso:parseFloat($("fPeso").value),altura:normH(parseFloat($("fAltura").value))};
}
function updatePreview(){
  const f=readForm(), pv=$("preview");
  if(!(f.peso>0&&f.altura>0.5&&f.altura<2.6)){pv.innerHTML='<span class="muted" style="font-size:13px">Preencha peso e altura para ver o IMC.</span>';return}
  const imc=calc(f.peso,f.altura), c=classify(imc);
  pv.innerHTML=`<span class="muted" style="font-size:12px">IMC calculado</span><div class="big">${fmt(imc)}</div><div><span class="pill" style="background:${col(c)}">${c.n}</span></div>`;
}
["fPeso","fAltura"].forEach(i=>$(i).addEventListener("input",updatePreview));

$("form").addEventListener("submit",e=>{
  e.preventDefault();
  const f=readForm(), errs=[];
  if(f.nome.length<2) errs.push("informe o nome do paciente");
  if(!(f.idade>=1&&f.idade<=120)) errs.push("idade entre 1 e 120 anos");
  if(!(f.peso>=2&&f.peso<=400)) errs.push("peso entre 2 e 400 kg");
  if(!(f.altura>=0.5&&f.altura<=2.6)) errs.push("altura entre 50 e 260 cm");
  if(errs.length){$("err").textContent="Verifique: "+errs.join(", ")+".";return}
  $("err").textContent="";
  if(editing){
    const p=patients.find(x=>x.id===editing);
    Object.assign(p,{nome:f.nome,idade:f.idade,sexo:f.sexo,altura:f.altura});
    last(p).peso=f.peso;
    selected=p.id; toast("Paciente atualizado");
  }else{
    const p={id:uid(),nome:f.nome,idade:f.idade,sexo:f.sexo,altura:f.altura,criado:Date.now(),medidas:[{data:today(),peso:f.peso}]};
    patients.push(p); selected=p.id; toast("Paciente cadastrado");
  }
  resetForm(); save(); render();
});
function resetForm(){editing=null;$("form").reset();$("formTitle").textContent="Novo paciente";$("btnSave").textContent="Cadastrar paciente";$("btnCancel").hidden=true;updatePreview()}
$("btnCancel").onclick=resetForm;
function startEdit(id){
  const p=patients.find(x=>x.id===id); editing=id;
  $("fNome").value=p.nome;$("fIdade").value=p.idade;$("fSexo").value=p.sexo;$("fPeso").value=last(p).peso;$("fAltura").value=Math.round(p.altura*100);
  $("formTitle").textContent="Editar paciente";$("btnSave").textContent="Salvar alterações";$("btnCancel").hidden=false;updatePreview();$("fNome").focus();
}

// Lista e filtros
CLASSES.forEach(c=>$("filt").insertAdjacentHTML("beforeend",`<option value="${c.k}">${c.n}</option>`));
["q","filt","ord"].forEach(i=>$(i).addEventListener("input",renderList));

function renderStats(){
  $("sTotal").textContent=patients.length;
  if(!patients.length){$("sAvg").textContent="—";$("sNormal").textContent="—";$("sDist").innerHTML="";$("sDistTxt").textContent="";return}
  const imcs=patients.map(imcOf);
  $("sAvg").textContent=fmt(imcs.reduce((a,b)=>a+b,0)/imcs.length);
  const cnt={};imcs.forEach(i=>{const k=classify(i).k;cnt[k]=(cnt[k]||0)+1});
  $("sNormal").textContent=Math.round(100*(cnt.normal||0)/imcs.length)+"%";
  $("sDist").innerHTML=CLASSES.filter(c=>cnt[c.k]).map(c=>`<div title="${c.n}: ${cnt[c.k]}" style="flex:${cnt[c.k]};background:${col(c)}"></div>`).join("");
  $("sDistTxt").textContent=CLASSES.filter(c=>cnt[c.k]).map(c=>`${c.n.replace("Obesidade ","Ob. ")}: ${cnt[c.k]}`).join(" · ");
}
function renderList(){
  const q=$("q").value.trim().toLowerCase(), f=$("filt").value, o=$("ord").value;
  let arr=patients.filter(p=>p.nome.toLowerCase().includes(q)&&(!f||classify(imcOf(p)).k===f));
  arr.sort({recent:(a,b)=>b.criado-a.criado,nome:(a,b)=>a.nome.localeCompare(b.nome,"pt-BR"),imcd:(a,b)=>imcOf(b)-imcOf(a),imca:(a,b)=>imcOf(a)-imcOf(b)}[o]);
  $("list").innerHTML=arr.length?arr.map(p=>{
    const imc=imcOf(p),c=classify(imc);
    return `<div class="card${p.id===selected?" sel":""}" data-id="${p.id}" tabindex="0" role="button" aria-label="Ver detalhes de ${esc(p.nome)}">
      <div><div class="name">${esc(p.nome)}</div><div class="meta">${p.idade} anos · ${p.sexo==="F"?"Feminino":"Masculino"} · ${fmt(last(p).peso)} kg · ${fmt(p.altura*100,0)} cm</div></div>
      <div style="display:grid;justify-items:end;gap:2px"><div class="imc">${fmt(imc)}</div><span class="pill" style="background:${col(c)}">${c.n}</span></div></div>`;
  }).join(""):`<div class="empty">${patients.length?"Nenhum paciente encontrado com esses filtros.":"Nenhum paciente cadastrado ainda. Use a ficha ao lado para cadastrar o primeiro."}</div>`;
  document.querySelectorAll(".card").forEach(el=>{
    const go=()=>{selected=el.dataset.id;confirmDel=false;renderList();renderDetail()};
    el.onclick=go; el.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();go()}};
  });
}

function sparkline(p){
  const ms=p.medidas; if(ms.length<2) return "";
  const W=320,H=90,pad=24, vals=ms.map(m=>calc(m.peso,p.altura));
  let lo=Math.min(...vals),hi=Math.max(...vals); if(hi-lo<1){lo-=.5;hi+=.5}
  const x=i=>pad+(W-2*pad)*i/(ms.length-1), y=v=>H-18-(H-30)*(v-lo)/(hi-lo);
  const pts=vals.map((v,i)=>`${x(i)},${y(v)}`).join(" ");
  const c=col(classify(vals[vals.length-1]));
  return `<div style="overflow-x:auto"><svg viewBox="0 0 ${W} ${H}" width="100%" style="max-width:520px" role="img" aria-label="Evolução do IMC">
    <polygon points="${x(0)},${H-18} ${pts} ${x(vals.length-1)},${H-18}" fill="${c}" opacity=".12"/>
    <polyline points="${pts}" fill="none" stroke="${c}" stroke-width="2"/>
    ${vals.map((v,i)=>`<circle cx="${x(i)}" cy="${y(v)}" r="${i===vals.length-1?4:2.5}" fill="${c}"/><text x="${x(i)}" y="${y(v)-7}" text-anchor="middle">${fmt(v)}</text><text x="${x(i)}" y="${H-4}" text-anchor="middle">${fdate(ms[i].data).slice(0,5)}</text>`).join("")}
  </svg></div>`;
}

function renderDetail(){
  const p=patients.find(x=>x.id===selected), d=$("detail");
  if(!p){d.innerHTML="";return}
  const peso=last(p).peso, h=p.altura, imc=calc(peso,h), c=classify(imc);
  const pMin=18.5*h*h, pMax=24.9*h*h;
  let ajuste= peso<pMin?`Ganhar ${fmt(pMin-peso)} kg`: peso>pMax?`Perder ${fmt(peso-pMax)} kg`:"Dentro da faixa";
  const pos=Math.max(0,Math.min(100,(imc-12)/(45-12)*100));
  const seg=[[12,18.5],[18.5,25],[25,30],[30,35],[35,40],[40,45]];
  let notes="";
  if(p.idade>=60){
    const idoso=imc<=22?"baixo peso":imc<27?"peso adequado":"sobrepeso";
    notes+=`<div class="note warn">Paciente idoso (60+ anos). Pelos pontos de corte usados pelo Ministério da Saúde para idosos (≤ 22 baixo peso; 22–27 adequado; ≥ 27 sobrepeso), este IMC indica <b>${idoso}</b>.</div>`;
  }
  if(p.idade<20) notes+=`<div class="note warn">Para menores de 20 anos, o IMC deve ser avaliado pelas curvas de IMC por idade e sexo (percentis/escore-z da OMS). A classificação acima é apenas de referência para adultos.</div>`;
  const first=p.medidas[0], diff=peso-first.peso;
  d.innerHTML=`<div class="detail panel" style="padding:16px;background:var(--bg)">
    <div class="dhead">
      <div><div class="eyebrow">Ficha do paciente</div><h3>${esc(p.nome)}</h3><div class="muted">${p.idade} anos · ${p.sexo==="F"?"Feminino":"Masculino"} · altura ${fmt(h,2)} m</div></div>
      <div class="toolbar"><button class="btn sm" id="dEdit">Editar</button><button class="btn sm danger" id="dDel">Apagar</button></div>
    </div>
    ${confirmDel?`<div class="confirm">Apagar ${esc(p.nome)} e todo o histórico? Esta ação não pode ser desfeita.
      <button class="btn sm danger" id="cYes" style="background:var(--danger);color:var(--surface)">Sim, apagar</button><button class="btn sm" id="cNo">Cancelar</button></div>`:""}
    <div style="display:flex;flex-wrap:wrap;gap:14px;align-items:baseline">
      <span class="num" style="font-size:40px;line-height:1">${fmt(imc)}</span>
      <span class="pill" style="background:${col(c)};font-size:13px">${c.n}</span>
    </div>
    <div class="gauge" aria-hidden="true">
      <div class="gmark" style="left:${pos}%">${fmt(imc)}</div>
      <div class="gbar">${seg.map((s,i)=>`<div style="flex:${s[1]-s[0]};background:${col(CLASSES[i])}"></div>`).join("")}</div>
      <div class="gticks"><span>12</span><span>18,5</span><span>25</span><span>30</span><span>35</span><span>40</span><span>45</span></div>
    </div>
    <div class="note">${c.t}</div>
    ${notes}
    <div class="facts">
      <div class="fact"><span>Peso atual</span><b>${fmt(peso)} kg</b></div>
      <div class="fact"><span>Faixa de peso saudável</span><b>${fmt(pMin)}–${fmt(pMax)} kg</b></div>
      <div class="fact"><span>Para a faixa saudável</span><b>${ajuste}</b></div>
      <div class="fact"><span>Variação desde ${fdate(first.data)}</span><b>${p.medidas.length>1?(diff>0?"+":"")+fmt(diff)+" kg":"—"}</b></div>
    </div>
    <div style="display:grid;gap:8px">
      <h2>Histórico de pesagens</h2>
      ${sparkline(p)}
      <div class="tbl"><table><thead><tr><th>Data</th><th>Peso</th><th>IMC</th><th>Classificação</th><th></th></tr></thead><tbody>
        ${p.medidas.map((m,i)=>{const v=calc(m.peso,h),k=classify(v);return `<tr><td class="n">${fdate(m.data)}</td><td class="n">${fmt(m.peso)} kg</td><td class="n">${fmt(v)}</td><td><span class="pill" style="background:${col(k)}">${k.n}</span></td><td>${p.medidas.length>1?`<button class="btn sm" data-rm="${i}" aria-label="Remover pesagem">Remover</button>`:""}</td></tr>`}).reverse().join("")}
      </tbody></table></div>
      <form class="addm" id="mForm">
        <label>Data<input type="date" id="mData" value="${today()}"></label>
        <label>Novo peso (kg)<input type="number" step="0.1" id="mPeso" inputmode="decimal" placeholder="${fmt(peso)}"></label>
        <button class="btn primary" type="submit">Registrar pesagem</button>
      </form>
    </div>
  </div>`;
  $("dEdit").onclick=()=>startEdit(p.id);
  $("dDel").onclick=()=>{confirmDel=true;renderDetail()};
  if(confirmDel){
    $("cNo").onclick=()=>{confirmDel=false;renderDetail()};
    $("cYes").onclick=()=>{patients=patients.filter(x=>x.id!==p.id);if(editing===p.id)resetForm();selected=null;confirmDel=false;save();render();toast("Paciente apagado")};
    $("cYes").focus();
  }
  d.querySelectorAll("[data-rm]").forEach(b=>b.onclick=()=>{p.medidas.splice(+b.dataset.rm,1);save();render();toast("Pesagem removida")});
  $("mForm").onsubmit=e=>{
    e.preventDefault(); const w=parseFloat($("mPeso").value), dt=$("mData").value||today();
    if(!(w>=2&&w<=400)){toast("Informe um peso entre 2 e 400 kg");return}
    p.medidas.push({data:dt,peso:w}); p.medidas.sort((a,b)=>a.data.localeCompare(b.data));
    save(); render(); toast("Pesagem registrada");
  };
}
function render(){renderStats();renderList();renderDetail()}

load();
selected=patients[0]?.id||null;
render();