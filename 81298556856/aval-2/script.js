
const initial=[
{id:1,name:"Plínio Gabriel",handle:"@pliniogbrl",text:"Tem músicas que parecem ter sido escritas exatamente para determinados momentos da vida.",likes:12,liked:false,saved:false,comments:[],mine:true,time:"Publicação de exemplo"},
{id:2,name:"Plínio Gabriel",handle:"@pliniogbrl",text:"Uma tarde tranquila, uma boa música brasileira e nenhuma pressa. Às vezes é disso que a gente precisa.",likes:8,liked:false,saved:false,comments:[],mine:true,time:"Publicação de exemplo"},
{id:3,name:"Plínio Gabriel",handle:"@pliniogbrl",text:"O Flamengo não é apenas um time. É uma paixão que atravessa gerações.",likes:24,liked:false,saved:false,comments:[],mine:true,time:"Publicação de exemplo"}
];

let posts=JSON.parse(localStorage.getItem("mf_posts")||"null")||initial;
let currentFilter="all";

const feed=document.getElementById("feed");
const content=document.getElementById("content");

content.addEventListener("input",()=>{
document.getElementById("counter").textContent=content.value.length+" / 500";
});

function store(){
localStorage.setItem("mf_posts",JSON.stringify(posts));
render();
}

function safe(s){
return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}

function render(){
let list=posts.filter(p=>{
if(currentFilter==="popular")return p.likes>=10;
if(currentFilter==="saved")return p.saved;
if(currentFilter==="mine")return p.mine;
return true;
});

feed.innerHTML="";

if(!list.length){
feed.innerHTML='<div id="empty">Nenhuma publicação por aqui ainda.</div>';
return;
}

list.forEach(p=>{
let el=document.createElement("article");
el.className="post";
el.innerHTML=`
<div class="posthead">
<div class="avatar">P</div>
<div><div class="postname">${safe(p.name)}</div><div class="handle">${safe(p.handle)}</div></div>
<div class="posttime">${safe(p.time)}</div>
</div>
<div class="posttext">${safe(p.text)}</div>
<div class="postactions">
<button class="action ${p.liked?'liked':''}" data-action="like" data-id="${p.id}">♥ ${p.likes}</button>
<button class="action" data-action="comments" data-id="${p.id}">◯ ${p.comments.length} respostas</button>
<button class="action" data-action="share" data-id="${p.id}">↗ Compartilhar</button>
<button class="action ${p.saved?'saved':''}" data-action="save" data-id="${p.id}">▣</button>
${p.mine?`<button class="action delete" data-action="delete" data-id="${p.id}">Excluir</button>`:""}
</div>
<div class="comments" id="comments-${p.id}">
<div>${p.comments.map(c=>`<div class="comment"><b>Visitante:</b> ${safe(c)}</div>`).join("")}</div>
<div class="commentform">
<input id="input-${p.id}" placeholder="Escreva uma resposta...">
<button data-action="reply" data-id="${p.id}">Enviar</button>
</div>
</div>`;
feed.appendChild(el);
});
}

function publish(){
let text=content.value.trim();
if(!text)return alert("Escreva alguma coisa primeiro.");

posts.unshift({
id:Date.now(),
name:"Plínio Gabriel",
handle:"@pliniogbrl",
text:text,
likes:0,
liked:false,
saved:false,
comments:[],
mine:true,
time:"Agora"
});

content.value="";
document.getElementById("counter").textContent="0 / 500";
store();
}

function filterPosts(filter,button){
currentFilter=filter;
document.querySelectorAll(".side button,.tabs button").forEach(b=>b.classList.remove("selected","active"));
button.classList.add(button.closest(".tabs")?"active":"selected");
render();
}

feed.addEventListener("click",async e=>{
let b=e.target.closest("button[data-action]");
if(!b)return;

let id=Number(b.dataset.id);
let p=posts.find(x=>x.id===id);
if(!p)return;

switch(b.dataset.action){
case"like":
p.liked=!p.liked;
p.likes+=p.liked?1:-1;
store();
break;

case"save":
p.saved=!p.saved;
store();
break;

case"delete":
if(confirm("Excluir esta publicação?")){
posts=posts.filter(x=>x.id!==id);
store();
}
break;

case"comments":{
let box=document.getElementById("comments-"+id);
box.style.display=box.style.display==="block"?"none":"block";
break;
}

case"reply":{
let input=document.getElementById("input-"+id);
let value=input.value.trim();
if(value){
p.comments.push(value);
store();
document.getElementById("comments-"+id).style.display="block";
}
break;
}

case"share":
try{
await navigator.clipboard.writeText(location.href+" — "+p.text);
alert("Link copiado!");
}catch(err){
alert(p.text);
}
break;
}
});

render();
