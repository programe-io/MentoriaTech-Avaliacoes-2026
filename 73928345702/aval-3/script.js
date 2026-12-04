
const $=id=>document.getElementById(id);

const ex=[
{id:1,nome:"Ana Souza (exemplo)",idade:29,sexo:"Feminino",hist:[{d:"2026-10-02",p:66,a:1.65},{d:"2026-12-01",p:63,a:1.65}]},
{id:2,nome:"Carlos Lima (exemplo)",idade:45,sexo:"Masculino",hist:[{d:"2026-11-20",p:96,a:1.76}]},
{id:3,nome:"Marta Alves (exemplo)",idade:68,sexo:"Feminino",hist:[{d:"2026-11-28",p:52,a:1.58}]}
];

let dados=ex,sel=1,edit=null,apagar=null,removido=null;

try{
const s=JSON.parse(localStorage.getItem("imc2"));
if(Array.isArray(s)){
dados=s;
sel=s[0]?.id
}
}catch(e){}

const gravar=()=>{
try{
localStorage.setItem("imc2",JSON.stringify(dados))
}catch(e){}
};

const n1=v=>v.toFixed(1).replace(".",",");

const esc=s=>s.replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

const ult=p=>p.hist[p.hist.length-1];

const imc=h=>Math.round(h.p/(h.a*h.a)*10)/10;

const ADULTO=[
[18.5,"Abaixo do peso","baixo","Procure orientação para ganhar peso com saúde e investigar a causa."],
[25,"Peso normal","ok","Mantenha alimentação equilibrada, atividade física e consultas de rotina."],
[30,"Sobrepeso","sobre","Vale revisar alimentação e atividade física com acompanhamento."],
[35,"Obesidade grau I","ob","Recomendado acompanhamento médico e nutricional."],
[40,"Obesidade grau II","grave","Acompanhamento médico necessário; avaliar pressão, glicemia e colesterol."],
[Infinity,"Obesidade grau III","grave","Encaminhar para acompanhamento especializado."]
];

function classe(v,idade){
if(idade<20)
return{t:"Avaliar por curva",c:"na",d:"Menores de 20 anos são avaliados por curvas de IMC por idade e sexo (OMS). As faixas de adulto não se aplicam.",g:"menor"};

if(idade>=60){
const r=v<22?["Baixo peso","baixo","Atenção ao risco de desnutrição e perda de massa muscular."]:v<=27?["Peso adequado","ok","Mantenha alimentação adequada e exercícios de força."]:["Sobrepeso","sobre","Recomendado acompanhamento, preservando a massa muscular."];
return{t:r[0],c:r[1],d:r[2],g:v<22?"baixo":v<=27?"ok":"acima",min:22,max:27}
}

const r=ADULTO.find(x=>v<x[0]);
return{t:r[1],c:r[2],d:r[3],g:v<18.5?"baixo":v<25?"ok":"acima",min:18.5,max:24.9}
}

function regua(v,idade){
const f=idade>=60?[[22,"baixo"],[27.05,"ok"],[45,"sobre"]]:[[18.5,"baixo"],[25,"ok"],[30,"sobre"],[35,"ob"],[45,"grave"]];

const x=n=>(Math.min(45,Math.max(15,n))-15)/30*100;
let a=15,h="";

f.forEach(([b,c],i)=>{
h+=`<i style="width:${x(b)-x(a)}%;--c:var(--${c})"></i>`;
if(i<f.length-1)
h+=`<span style="left:${x(b)}%">${String(Math.floor(b*10)/10).replace(".",",")}</span>`;
a=b
});

return`<div class="regua" aria-hidden="true">${h}<s style="left:${x(v)}%"></s></div>`
}

function ficha(){
const p=dados.find(x=>x.id===sel);

if(!p){
$("ficha").innerHTML='<h2>Ficha do paciente</h2><p class="mute">Cadastre ou selecione um paciente para ver o IMC.</p>';
return
}

const h=ult(p),v=imc(h),k=classe(v,p.idade);

const faixa=k.min?`${n1(k.min*h.a*h.a)} a ${n1(k.max*h.a*h.a)} kg`:"Usar curva por idade";

let dif="Dentro da faixa";
if(!k.min)dif="Não se aplica";
else if(k.g==="baixo")dif=`Ganhar cerca de ${n1(k.min*h.a*h.a-h.p)} kg`;
else if(k.g==="acima")dif=`Reduzir cerca de ${n1(h.p-k.max*h.a*h.a)} kg`;

$("ficha").innerHTML=`<h2>${esc(p.nome)}</h2><p class="mute">${p.idade} anos · ${p.sexo}</p>
<div class="row" style="--c:var(--${k.c});margin-top:14px;gap:14px"><span class="big">${n1(v)}</span><span class="tag">${k.t}</span></div>
${k.min?regua(v,p.idade):""}<p style="margin-top:10px">${k.d}</p>
<dl>
<div><dt>Peso atual</dt><dd>${n1(h.p)} kg</dd></div>
<div><dt>Altura</dt><dd>${h.a.toFixed(2).replace(".",",")} m</dd></div>
<div><dt>Faixa de peso de referência</dt><dd>${faixa}</dd></div>
<div><dt>Meta</dt><dd>${dif}</dd></div>
<div><dt>Água por dia</dt><dd>${p.idade<20?"Não se aplica":n1(h.p*.035)+" litros"}</dd></div>
</dl>
<dt class="mute">Histórico de medições</dt>
${p.hist.slice().reverse().map(m=>`<p>${m.d.split("-").reverse().join("/")}: ${n1(m.p)} kg, IMC ${n1(imc(m))}</p>`).join("")}`
}

function tela(){
const g=dados.map(p=>classe(imc(ult(p)),p.idade).g);
const c=t=>g.filter(x=>x===t).length;

const media=dados.length?n1(dados.reduce((s,p)=>s+imc(ult(p)),0)/dados.length):"–";

$("stats").innerHTML=[
["Pacientes",dados.length],
["IMC médio",media],
["Na faixa adequada",c("ok")],
["Fora da faixa",c("baixo")+c("acima")]
].map(([a,b])=>`<div class="card"><span class="mute">${a}</span><b>${b}</b></div>`).join("");

const q=$("busca").value.trim().toLowerCase(),o=$("ordem").value;

const l=dados.filter(p=>p.nome.toLowerCase().includes(q)).sort((a,b)=>o==="nome"?a.nome.localeCompare(b.nome):o==="imc"?imc(ult(b))-imc(ult(a)):b.id-a.id);

$("lista").innerHTML=l.map(p=>{
const v=imc(ult(p)),k=classe(v,p.idade);

return`<li data-id="${p.id}">
<div class="who"><b>${esc(p.nome)}</b><div class="mute">${p.idade} anos</div></div>
<span class="imc">${n1(v)}</span>
<span class="tag" style="--c:var(--${k.c})">${k.t}</span>
<div class="row">
${apagar===p.id?'<span>Apagar este paciente?</span><button class="del" data-a="sim">Sim, apagar</button><button data-a="nao">Cancelar</button>':'<button data-a="ver">Ver</button><button data-a="editar">Editar</button><button class="del" data-a="apagar">Apagar</button>'}
</div>
</li>`
}).join("")||`<li class="mute">Nenhum paciente cadastrado.</li>`;

ficha()
}

function reset(){
edit=null;
$("f").reset();
$("erro").textContent="";
$("tform").textContent="Novo paciente";
$("salvar").textContent="Calcular e salvar"
}

$("f").onsubmit=e=>{
e.preventDefault();

const num=id=>Number($(id).value.trim().replace(",",".")||NaN);
const nome=$("nome").value.trim(),idade=num("idade"),p=num("peso");
let a=num("altura");
if(a>3)a/=100;

const err=!nome?"Digite o nome do paciente.":!(Number.isInteger(idade)&&idade>=2&&idade<=120)?"Digite a idade em anos inteiros, de 2 a 120.":!(p>=8&&p<=400)?"Digite o peso em kg, de 8 a 400.":!(a>=.6&&a<=2.5)?"Digite a altura entre 0,60 e 2,50 m.":"";

$("erro").textContent=err;
if(err)return;

const t=new Date(),d=[t.getFullYear(),t.getMonth()+1,t.getDate()].map(x=>String(x).padStart(2,"0")).join("-");
const m={d,p,a};

let r=dados.find(x=>x.id===edit);

if(r){
const u=ult(r);
if(u.p!==p||u.a!==a){
if(u.d===d)r.hist[r.hist.length-1]=m;
else r.hist.push(m)
}
Object.assign(r,{nome,idade,sexo:$("sexo").value})
}
else{
r={id:Date.now(),nome,idade,sexo:$("sexo").value,hist:[m]};
dados.push(r)
}

sel=r.id;
gravar();
reset();
tela()
};

$("limpar").onclick=reset;
$("busca").oninput=$("ordem").onchange=tela;

$("lista").onclick=e=>{
const a=e.target.dataset.a;
if(!a)return;

const id=Number(e.target.closest("li").dataset.id);
const i=dados.findIndex(x=>x.id===id),p=dados[i];

if(a==="ver"){sel=id;tela();return}

if(a==="editar"){
edit=sel=id;
const h=ult(p);
$("nome").value=p.nome;
$("idade").value=p.idade;
$("sexo").value=p.sexo;
$("peso").value=String(h.p).replace(".",",");
$("altura").value=h.a.toFixed(2).replace(".",",");
$("tform").textContent="Editar paciente";
$("salvar").textContent="Salvar alterações";
tela();
$("nome").focus();
return
}

if(a==="apagar")apagar=id;
if(a==="nao")apagar=null;

if(a==="sim"){
removido=p;
dados.splice(i,1);
apagar=null;
if(sel===id)sel=dados[0]?.id;
if(edit===id)reset();
gravar();
$("msg").textContent=p.nome+" foi apagado.";
$("desfazer").hidden=false
}

tela()
};

$("volta").onclick=()=>{
if(removido){
dados.push(removido);
sel=removido.id;
removido=null;
gravar();
$("desfazer").hidden=true;
tela()
}
};

$("copiar").onclick=()=>{
const t=["Nome;Idade;Sexo;Peso (kg);Altura (m);IMC;Classificação",
...dados.map(p=>{
const h=ult(p),v=imc(h);
return[p.nome.replace(/;/g,","),p.idade,p.sexo,n1(h.p),h.a.toFixed(2).replace(".",","),n1(v),classe(v,p.idade).t].join(";")
})].join("\n");

const alt=()=>{
$("saida").innerHTML='<textarea aria-label="Relatório"></textarea>';
const x=$("saida").firstChild;
x.value=t;
x.select()
};

try{
navigator.clipboard.writeText(t).then(()=>{
$("saida").innerHTML='<p class="mute">Relatório copiado. Cole em uma planilha.</p>'
},alt)
}catch(e){alt()}
};

tela();
