
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Purplegram</title>
<style>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');

:root {
  --bg: #0d0912;
  --panel: #17111f;
  --line: #30223d;
  --purple: #9b4dff;
  --text: #f8f3ff;
  --muted: #a99bb6;
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  background: var(--bg);
  color: var(--text);
  font-family: Inter, Arial, sans-serif;
}

button, input, textarea {
  font: inherit;
}

button {
  cursor: pointer;
  color: inherit;
}

.sidebar {
  position: fixed;
  inset: 0 auto 0 0;
  width: 238px;
  padding: 28px 17px;
  background: #100b17;
  border-right: 1px solid var(--line);
  z-index: 5;
}

.logo {
  font-size: 27px;
  font-weight: 900;
  margin: 3px 10px 37px;
  background: linear-gradient(90deg,#fff,#c17bff);
  color: transparent;
  background-clip: text;
}

.nav {
  display: grid;
  gap: 7px;
}

.nav button {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 13px 12px;
  border: 0;
  border-radius: 12px;
  background: transparent;
  color: #d6cadd;
  text-align: left;
  font-size: 14px;
}

.nav button:hover,
.nav button.active {
  background: #2b1a3b;
  color: white;
}

.ico {
  font-size: 21px;
  width: 25px;
}

.main {
  margin-left: 238px;
  padding: 25px 4%;
}

.layout {
  display: grid;
  grid-template-columns: minmax(400px,630px) 285px;
  gap: 48px;
  justify-content: center;
}

.stories {
  display: flex;
  gap: 17px;
  overflow-x: auto;
  padding: 12px 3px 22px;
}

.story {
  border: 0;
  background: none;
  min-width: 66px;
  text-align: center;
}

.story-ring {
  width: 65px;
  height: 65px;
  border-radius: 50%;
  padding: 3px;
  margin: auto auto 7px;
  background: linear-gradient(45deg,#ffb34c,#d83bda,#763cff);
}

.avatar {
  width: 39px;
  height: 39px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  border: 2px solid #bd76ff;
  background: linear-gradient(135deg,#57209a,#c45cff);
  font-weight: 800;
}

.story-ring .avatar {
  width: 100%;
  height: 100%;
  border: 3px solid var(--bg);
}

.story small {
  font-size: 11px;
  color: #d5c9df;
}

.post {
  border: 1px solid var(--line);
  border-radius: 13px;
  margin: 0 auto 23px;
  overflow: hidden;
  max-width: 510px;
}

.post-head {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px;
}

.post-head .meta {
  flex: 1;
}

.post-head strong {
  font-size: 13px;
}

.post-head small {
  display: block;
  color: var(--muted);
  font-size: 11px;
  margin-top: 3px;
}

.post-img {
  width: 100%;
  display: block;
  max-height: 620px;
  object-fit: cover;
  aspect-ratio: 1/1;
  background: #20132c;
}

.post-actions {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 10px 12px 3px;
}

.act {
  background: none;
  border: 0;
  padding: 0;
  font-size: 24px;
}

.act.liked {
  color: #ff4d9b;
}

.act.save {
  margin-left: auto;
}

.post-body {
  padding: 4px 13px 14px;
  font-size: 13px;
  line-height: 1.5;
}

.likes {
  font-weight: 800;
  margin: 3px 0 4px;
}

.comments {
  color: var(--muted);
  margin-top: 5px;
  cursor: pointer;
}

.time {
  font-size: 10px;
  color: #82758d;
  margin-top: 6px;
}

.comment-row {
  display: flex;
  border-top: 1px solid #24192d;
  padding: 9px 12px;
  gap: 8px;
}

.comment-row input {
  flex: 1;
  min-width: 0;
  background: none;
  border: 0;
  color: white;
  outline: 0;
  font-size: 12px;
}

.comment-row button {
  border: 0;
  background: none;
  color: #b56cff;
  font-weight: 800;
}

.right {
  padding-top: 28px;
}

.profile-line,
.suggestion {
  display: flex;
  align-items: center;
  gap: 11px;
  margin-bottom: 20px;
}

.profile-line .info,
.suggestion .info {
  flex: 1;
}

.profile-line small,
.suggestion small {
  display: block;
  color: var(--muted);
  font-size: 11px;
  margin-top: 4px;
}

.link-btn {
  border: 0;
  background: none;
  color: #b875ff;
  font-weight: 800;
  font-size: 11px;
}

.right-title {
  color: var(--muted);
  font-size: 12px;
  margin: 24px 0 15px;
}

.page {
  display: none;
}

.page.active {
  display: block;
}

.page-heading {
  font-size: 23px;
  margin: 8px 0 20px;
}

.searchbox,
.field {
  width: 100%;
  background: var(--panel);
  border: 1px solid var(--line);
  padding: 13px;
  color: white;
  border-radius: 10px;
  outline: none;
  margin-bottom: 12px;
}

.explore-grid,
.profile-grid {
  display: grid;
  grid-template-columns: repeat(3,1fr);
  gap: 4px;
}

.explore-grid img,
.profile-grid img {
  width: 100%;
  aspect-ratio: 1;
  object-fit: cover;
}

.tile {
  aspect-ratio: 1;
  background: linear-gradient(135deg,#38134e,#9b4dff);
  display: grid;
  place-items: center;
  font-size: 40px;
}

.reels-grid {
  display: grid;
  grid-template-columns: repeat(3,1fr);
  gap: 8px;
}

.reel {
  aspect-ratio: 9/14;
  background: linear-gradient(150deg,#251033,#a64cff,#321348);
  border-radius: 10px;
  display: grid;
  place-items: center;
  font-size: 45px;
}

.messages {
  display: grid;
  grid-template-columns: 220px 1fr;
  height: 550px;
  border: 1px solid var(--line);
  border-radius: 15px;
  overflow: hidden;
}

.chat-list {
  border-right: 1px solid var(--line);
  padding: 15px;
}

.chat-person {
  display: flex;
  gap: 10px;
  align-items: center;
  padding: 12px 5px;
  cursor: pointer;
}

.chat-window {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.chat-top {
  padding: 17px;
  border-bottom: 1px solid var(--line);
  font-weight: 700;
}

.chat-content {
  padding: 20px;
  flex: 1;
  overflow: auto;
}

.bubble {
  background: #342044;
  padding: 11px 14px;
  border-radius: 15px;
  margin: 8px 0;
  max-width: 75%;
  font-size: 13px;
}

.bubble.me {
  margin-left: auto;
  background: #7935bb;
}

.chat-send {
  display: flex;
  padding: 12px;
  gap: 8px;
}

.chat-send input {
  flex: 1;
  min-width: 0;
  border-radius: 25px;
  background: var(--panel);
  border: 1px solid var(--line);
  padding: 12px;
  color: white;
}

.btn {
  border: 0;
  border-radius: 10px;
  padding: 12px 17px;
  background: linear-gradient(100deg,#7734d2,#b34fff);
  font-weight: 800;
  color: white;
}

.profile-cover {
  height: 170px;
  border-radius: 15px;
  background: linear-gradient(110deg,#32124e,#8f3dd0,#d16cff);
}

.profile-info {
  display: flex;
  align-items: end;
  gap: 16px;
  padding: 0 20px;
}

.profile-info .avatar {
  width: 95px;
  height: 95px;
  margin-top: -40px;
}

.stats {
  display: flex;
  gap: 25px;
  margin: 22px 0;
  font-size: 13px;
}

.modal-bg {
  position: fixed;
  inset: 0;
  background: #000b;
  z-index: 20;
  display: grid;
  place-items: center;
  padding: 18px;
}

.modal {
  width: min(440px,100%);
  background: #1b1225;
  border: 1px solid var(--line);
  border-radius: 19px;
  padding: 23px;
}

.modal h2 {
  font-size: 19px;
  margin-bottom: 18px;
}

textarea.field {
  min-height: 100px;
  resize: vertical;
}

.row {
  display: flex;
  gap: 9px;
}

.row > * {
  flex: 1;
}

.toast {
  position: fixed;
  bottom: 25px;
  left: 50%;
  transform: translateX(-50%);
  background: #813bd0;
  padding: 12px 20px;
  border-radius: 12px;
  z-index: 50;
}

@media(max-width:1050px) {
  .layout {
    grid-template-columns: minmax(0,630px);
  }
  .right {
    display: none;
  }
}

@media(max-width:700px) {
  .sidebar {
    inset: auto 0 0;
    width: 100%;
    height: 65px;
    padding: 5px;
    border-right: 0;
    border-top: 1px solid var(--line);
  }
  .logo {
    display: none;
  }
  .nav {
    display: flex;
    justify-content: space-around;
  }
  .nav button {
    padding: 10px;
  }
  .nav .label {
    display: none;
  }
  .main {
    margin: 0;
    padding: 15px 10px 85px;
  }
  .layout {
    display: block;
  }
  .post {
    border-radius: 0;
    border-left: 0;
    border-right: 0;
    margin-left: -10px;
    margin-right: -10px;
  }
  .messages {
    grid-template-columns: 90px 1fr;
  }
  .chat-person span {
    display: none;
  }
}
</style>
</head>

<body>

<aside class="sidebar">
  <div class="logo">purplegram</div>

  <nav class="nav">
    <button class="active" data-page="home"><span class="ico">⌂</span> <span class="label">Página inicial</span></button>
    <button data-page="search"><span class="ico">⌕</span> <span class="label">Pesquisar</span></button>
    <button data-page="explore"><span class="ico">▦</span> <span class="label">Explorar</span></button>
    <button data-page="reels"><span class="ico">▻</span> <span class="label">Reels</span></button>
    <button data-page="messages"><span class="ico">➤</span> <span class="label">Mensagens</span></button>
    <button data-page="notifications"><span class="ico">♡</span> <span class="label">Notificações</span></button>
    <button id="createBtn"><span class="ico">⊕</span> <span class="label">Criar publicação</span></button>
    <button data-page="profile"><span class="ico">◉</span> <span class="label">Perfil</span></button>
  </nav>
</aside>

<main class="main">

<section class="page active" id="page-home">
<div class="layout">

<div>
<div class="stories" id="stories"></div>
<div id="feed"></div>
</div>

<aside class="right">
  <div class="profile-line">
    <div class="avatar" id="rightAvatar">R</div>
    <div class="info">
      <b id="rightName">raphael</b>
      <small>Seu perfil</small>
    </div>
    <button class="link-btn" data-page="profile">Perfil</button>
  </div>

  <div class="right-title">Sugestões para você</div>
  <div id="suggestions"></div>
</aside>

</div>
</section>

<section class="page" id="page-search">
<h1 class="page-heading">Pesquisar</h1>
<input class="searchbox" id="searchInput" placeholder="Buscar pessoas...">
<div id="searchResults"></div>
</section>

<section class="page" id="page-explore">
<h1 class="page-heading">Explorar</h1>
<div class="explore-grid" id="exploreGrid"></div>
</section>

<section class="page" id="page-reels">
<h1 class="page-heading">Reels</h1>
<div class="reels-grid" id="reelsGrid"></div>
</section>

<section class="page" id="page-messages">
<h1 class="page-heading">Mensagens</h1>
<div class="messages">
  <div class="chat-list">
    <b>Conversas</b>
    <div id="chatPeople"></div>
  </div>
  <div class="chat-window">
    <div class="chat-top" id="chatTitle">Suas mensagens</div>
    <div class="chat-content" id="chatContent">Escolha uma conversa.</div>
    <div class="chat-send">
      <input id="chatInput" placeholder="Enviar mensagem...">
      <button class="btn" id="sendChat">Enviar</button>
    </div>
  </div>
</div>
</section>

<section class="page" id="page-notifications">
<h1 class="page-heading">Notificações</h1>
<div id="notificationsList"></div>
</section>

<section class="page" id="page-profile">
<h1 class="page-heading">Perfil</h1>
<div class="profile-cover"></div>
<div class="profile-info">
  <div class="avatar" id="profileAvatar">R</div>
  <div>
    <h2 id="profileName">raphael</h2>
    <small id="profileHandle">@raphael</small>
  </div>
  <button class="btn" style="margin-left:auto" id="editProfile">Editar perfil</button>
</div>
<p id="profileBio" style="margin:16px 20px"></p>
<div class="stats">
  <span><b id="postCount">0</b> publicações</span>
  <span><b>128</b> seguidores</span>
  <span><b>96</b> seguindo</span>
</div>
<div class="profile-grid" id="profileGrid"></div>
</section>

</main>

<div id="modalRoot"></div>
<div id="toastRoot"></div>

<script>
const $ = s => document.querySelector(s);

const photo = id =>
`https://images.unsplash.com/${id}?auto=format&fit=crop&w=600&q=85`;

const demoUsers = [
{name:'mariana',full:'Mariana Costa',avatar:'M'},
{name:'lucas.jpg',full:'Lucas Oliveira',avatar:'L'},
{name:'ana.clara',full:'Ana Clara',avatar:'A'},
{name:'pedro.vx',full:'Pedro Vieira',avatar:'P'},
{name:'isabela',full:'Isabela Souza',avatar:'I'}
];

const demoPosts = [
{
user:'mariana',
avatar:'M',
caption:'Dias leves e boas energias. 💜',
image:photo('photo-1517841905240-472988babdf9'),
likes:248
},
{
user:'lucas.jpg',
avatar:'L',
caption:'Um lugar que parece outro mundo 🌄',
image:photo('photo-1500530855697-b586d89ba3ee'),
likes:132
},
{
user:'ana.clara',
avatar:'A',
caption:'Pequenos detalhes, grandes momentos ✨',
image:photo('photo-1490750967868-88aa4486c946'),
likes:89
}
];

let user = JSON.parse(localStorage.pgUser || 'null') || {
name:'raphael',
full:'Raphael',
bio:'Bem-vindo ao meu Purplegram 💜',
avatar:'R'
};

let posts = JSON.parse(localStorage.pgPosts || 'null') || demoPosts;
let liked = JSON.parse(localStorage.pgLiked || '{}');
let saved = JSON.parse(localStorage.pgSaved || '{}');
let comments = JSON.parse(localStorage.pgComments || '{}');
let chats = JSON.parse(localStorage.pgChats || '{}');
let notifications = [
'mariana curtiu sua publicação.',
'lucas.jpg começou a seguir você.',
'ana.clara comentou: Que lindo! 💜'
];

let activeChat = 'mariana';

function persist() {
  localStorage.pgUser = JSON.stringify(user);
  localStorage.pgPosts = JSON.stringify(posts);
  localStorage.pgLiked = JSON.stringify(liked);
  localStorage.pgSaved = JSON.stringify(saved);
  localStorage.pgComments = JSON.stringify(comments);
  localStorage.pgChats = JSON.stringify(chats);
}

function avatar(letter) {
  return `<div class="avatar">${letter}</div>`;
}

function toast(msg) {
  $('#toastRoot').innerHTML = `<div class="toast">${msg}</div>`;
  setTimeout(() => $('#toastRoot').innerHTML='',2200);
}

function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g,c=>({
    '&':'&amp;',
    '<':'&lt;',
    '>':'&gt;',
    '"':'&quot;',
    "'":'&#39;'
  }[c]));
}

function go(page) {
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  $('#page-'+page)?.classList.add('active');

  document.querySelectorAll('.nav button[data-page]').forEach(b=>{
    b.classList.toggle('active',b.dataset.page===page);
  });

  if(page==='profile') renderProfile();
  if(page==='notifications') renderNotifications();
  if(page==='messages') renderChats();
  if(page==='explore') renderExplore();
  if(page==='reels') renderReels();
  if(page==='search') renderSearch('');
}

document.querySelectorAll('[data-page]').forEach(b=>{
  b.addEventListener('click',()=>go(b.dataset.page));
});

function renderUser() {
  $('#sideName') && ($('#sideName').textContent=user.name);
  $('#rightName').textContent=user.name;
  $('#profileName').textContent=user.name;
  $('#profileHandle').textContent='@'+user.name;
  $('#profileBio').textContent=user.bio;
  $('#rightAvatar').textContent=user.avatar;
  $('#profileAvatar').textContent=user.avatar;
}

function renderStories() {
  let users=[{name:'Seu story',avatar:user.avatar},...demoUsers];

  $('#stories').innerHTML=users.map((u,i)=>`
    <button class="story" data-story="${i}">
      <div class="story-ring">${avatar(u.avatar)}</div>
      <small>${u.name}</small>
    </button>
  `).join('');

  document.querySelectorAll('[data-story]').forEach(b=>{
    b.onclick=()=>{
      let i=Number(b.dataset.story);
      if(i===0) openCreate();
      else toast('Story de '+users[i].name);
    };
  });
}

function renderFeed() {
  $('#feed').innerHTML=posts.map((p,i)=>`
    <article class="post">
      <div class="post-head">
        ${avatar(p.avatar || p.user[0].toUpperCase())}
        <div class="meta">
          <strong>${esc(p.user)}</strong>
          <small>Paulistana, PI</small>
        </div>
        <button class="act">···</button>
      </div>

      ${p.image
        ? `<img class="post-img" src="${esc(p.image)}" alt="Publicação">`
        : `<div class="post-img tile">💜</div>`
      }

      <div class="post-actions">
        <button class="act ${liked[i]?'liked':''}" onclick="toggleLike(${i})">
          ${liked[i]?'♥':'♡'}
        </button>
        <button class="act" onclick="focusComment(${i})">♧</button>
        <button class="act" onclick="toast('Compartilhamento de demonstração')">➤</button>
        <button class="act save" onclick="toggleSave(${i})">
          ${saved[i]?'▣':'▢'}
        </button>
      </div>

      <div class="post-body">
        <div class="likes">${(p.likes||0)+(liked[i]?1:0)} curtidas</div>
        <div><b>${esc(p.user)}</b> ${esc(p.caption)}</div>
        <div class="comments" onclick="focusComment(${i})">
          Ver todos os comentários
        </div>
        ${(comments[i]||[]).map(c=>`
          <div><b>${esc(c.name)}</b> ${esc(c.text)}</div>
        `).join('')}
        <div class="time">${p.time||'AGORA'}</div>
      </div>

      <div class="comment-row">
        <input id="comment-${i}" placeholder="Adicione um comentário...">
        <button onclick="addComment(${i})">Publicar</button>
      </div>
    </article>
  `).join('');
}

function toggleLike(i) {
  liked[i]=!liked[i];
  persist();
  renderFeed();
}

function toggleSave(i) {
  saved[i]=!saved[i];
  persist();
  renderFeed();
  toast(saved[i]?'Publicação salva':'Removida dos salvos');
}

function focusComment(i) {
  $('#comment-'+i)?.focus();
}

function addComment(i) {
  let input=$('#comment-'+i);
  let value=input.value.trim();
  if(!value)return;

  (comments[i]??=[]).push({name:user.name,text:value});
  persist();
  renderFeed();
  toast('Comentário publicado!');
}

function renderSuggestions() {
  $('#suggestions').innerHTML=demoUsers.map(u=>`
    <div class="suggestion">
      ${avatar(u.avatar)}
      <div class="info">
        <b style="font-size:12px">${u.name}</b>
        <small>Seguido por pessoas</small>
      </div>
      <button class="link-btn" onclick="
        this.textContent=this.textContent==='Seguir'?'Seguindo':'Seguir'
      ">Seguir</button>
    </div>
  `).join('');
}

function openModal(title,body) {
  $('#modalRoot').innerHTML=`
    <div class="modal-bg" id="modalBg">
      <div class="modal">
        <h2>${title}</h2>
        ${body}
      </div>
    </div>
  `;

  $('#modalBg').onclick=e=>{
    if(e.target.id==='modalBg') closeModal();
  };
}

function closeModal() {
  $('#modalRoot').innerHTML='';
}

function openCreate() {
  openModal('Criar publicação',`
    <input class="field" id="postImage" placeholder="URL da imagem">
    <textarea class="field" id="postCaption" placeholder="Escreva uma legenda..."></textarea>
    <div class="row">
      <button class="btn" onclick="closeModal()">Cancelar</button>
      <button class="btn" id="publish">Compartilhar</button>
    </div>
  `);

  $('#publish').onclick=()=>{
    let image=$('#postImage').value.trim();
    let caption=$('#postCaption').value.trim();

    if(!image&&!caption) {
      toast('Adicione uma foto ou legenda');
      return;
    }

    posts.unshift({
      user:user.name,
      avatar:user.avatar,
      caption,
      image,
      likes:0,
      time:'AGORA'
    });

    persist();
    closeModal();
    renderFeed();
    renderProfile();
    go('home');
    toast('Publicação compartilhada!');
  };
}

$('#createBtn').onclick=openCreate;

function renderProfile() {
  renderUser();

  let mine=posts.filter(p=>p.user===user.name);
  $('#postCount').textContent=mine.length;

  $('#profileGrid').innerHTML=mine.length
    ? mine.map(p=>p.image
      ? `<img src="${esc(p.image)}">`
      : `<div class="tile">💜</div>`
    ).join('')
    : `<div style="grid-column:1/-1;text-align:center;padding:50px;color:#a99bb6">
        Ainda não há publicações. Compartilhe seu primeiro momento! 💜
      </div>`;
}

$('#editProfile').onclick=()=>{
  openModal('Editar perfil',`
    <input class="field" id="editName" value="${esc(user.name)}" placeholder="Usuário">
    <input class="field" id="editFull" value="${esc(user.full)}" placeholder="Nome">
    <textarea class="field" id="editBio">${esc(user.bio)}</textarea>
    <div class="row">
      <button class="btn" onclick="closeModal()">Cancelar</button>
      <button class="btn" id="saveProfile">Salvar</button>
    </div>
  `);

  $('#saveProfile').onclick=()=>{
    user.name=$('#editName').value.trim()||user.name;
    user.full=$('#editFull').value.trim();
    user.bio=$('#editBio').value;
    user.avatar=user.name[0].toUpperCase();

    persist();
    closeModal();
    renderUser();
    renderProfile();
    toast('Perfil atualizado!');
  };
};

function renderExplore() {
  let pics=[
    'photo-1490730141103-6cac27aaab94',
    'photo-1470770841072-f978cf4d019e',
    'photo-1500534623283-312aade485b7',
    'photo-1518837695005-2083093ee35b',
    'photo-1470252649378-9c29740c9fa8',
    'photo-1501785888041-af3ef285b470',
    'photo-1493246507139-91e8fad9978e',
    'photo-1507525428034-b723cf961d3e',
    'photo-1472214103451-9374bd1c798e'
  ];

  $('#exploreGrid').innerHTML=pics.map(p=>`
    <img src="${photo(p)}" alt="Explorar">
  `).join('');
}

function renderReels() {
  $('#reelsGrid').innerHTML=['🎬','🌆','🌊','🎧','🌄','💜'].map(v=>`
    <div class="reel" onclick="toast('Reel de demonstração')">${v}</div>
  `).join('');
}

function renderSearch(q) {
  let list=demoUsers.filter(u=>
    u.name.includes(q.toLowerCase()) ||
    u.full.toLowerCase().includes(q.toLowerCase())
  );

  $('#searchResults').innerHTML=list.map(u=>`
    <div class="suggestion">
      ${avatar(u.avatar)}
      <div class="info">
        <b>${u.name}</b>
        <small>${u.full}</small>
      </div>
      <button class="btn" onclick="toast('Perfil de ${u.name}')">Ver perfil</button>
    </div>
  `).join('') || '<p>Nenhum usuário encontrado.</p>';
}

$('#searchInput').addEventListener('input',e=>{
  renderSearch(e.target.value);
});

function renderNotifications() {
  $('#notificationsList').innerHTML=notifications.map(n=>`
    <div class="profile-line" style="padding:15px;border-bottom:1px solid var(--line)">
      ${avatar('M')}
      <div class="info">${n}<small>Há pouco tempo</small></div>
    </div>
  `).join('');
}

function renderChats() {
  $('#chatPeople').innerHTML=demoUsers.map(u=>`
    <div class="chat-person" onclick="selectChat('${u.name}')">
      ${avatar(u.avatar)}
      <span>${u.name}</span>
    </div>
  `).join('');

  selectChat(activeChat);
}

function selectChat(name) {
  activeChat=name;
  $('#chatTitle').textContent=name;

  let msgs=chats[name]||[];

  $('#chatContent').innerHTML=msgs.map(m=>`
    <div class="bubble ${m.me?'me':''}">${esc(m.text)}</div>
  `).join('') || 'Esta é uma conversa de demonstração. Envie uma mensagem!';
}

function sendMessage() {
  let input=$('#chatInput');
  let value=input.value.trim();

  if(!value)return;

  (chats[activeChat]??=[]).push({
    text:value,
    me:true
  });

  persist();
  input.value='';
  selectChat(activeChat);
}

$('#sendChat').onclick=sendMessage;

$('#chatInput').addEventListener('keydown',e=>{
  if(e.key==='Enter')sendMessage();
});

renderUser();
renderStories();
renderFeed();
renderSuggestions();
renderProfile();
</script>
</body>
</html>


