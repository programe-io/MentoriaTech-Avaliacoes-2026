const overlay = document.getElementById('overlay');
const drawer = document.getElementById('drawer');
const drawerTitle = document.getElementById('drawerTitle');
const drawerContent = document.getElementById('drawerContent');
const modal = document.getElementById('modal');
const modalContent = document.getElementById('modalContent');
const toast = document.getElementById('toast');

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove('show'), 1800);
}

function openDrawer(title, html) {
  drawerTitle.textContent = title;
  drawerContent.innerHTML = html;
  drawer.classList.add('open');
  drawer.setAttribute('aria-hidden', 'false');
  if (window.innerWidth > 735) overlay.hidden = false;
}

function closeDrawer() {
  drawer.classList.remove('open');
  drawer.setAttribute('aria-hidden', 'true');
  overlay.hidden = true;
}

function openModal(html) {
  modalContent.innerHTML = html;
  modal.hidden = false;
}

function closeModal() {
  modal.hidden = true;
}

const people = [
  ['https://i.pravatar.cc/80?img=3','carlos.fotografia','Fotografia'],
  ['https://i.pravatar.cc/80?img=25','beatriz.lima','Segue você'],
  ['https://i.pravatar.cc/80?img=68','rafael.tech','Tecnologia'],
  ['https://i.pravatar.cc/80?img=44','camilaart','Arte digital'],
  ['https://i.pravatar.cc/80?img=5','maria_','Música']
];

const searchHtml = `<input class="search-box" id="searchBox" placeholder="Pesquisar" />
  <div id="searchResults">${people.map(p => `<div class="drawer-result"><img src="${p[0]}" alt=""/><div><strong>${p[1]}</strong><span>${p[2]}</span></div></div>`).join('')}</div>`;

const notificationsHtml = `<strong>Hoje</strong>${people.slice(0,3).map((p,i) => `<div class="drawer-result"><img src="${p[0]}" alt=""/><div><strong>${p[1]}</strong><span>${i === 0 ? 'curtiu sua foto. 1 h' : i === 1 ? 'começou a seguir você. 2 h' : 'comentou: Incrível! 3 h'}</span></div><button class="drawer-action">Seguir</button></div>`).join('')}`;

const messagesHtml = `<input class="search-box" placeholder="Pesquisar mensagens" />${people.map((p,i) => `<div class="drawer-result"><img src="${p[0]}" alt=""/><div><strong>${p[1]}</strong><span>${i === 0 ? 'Enviado há 5 min' : i === 1 ? 'Ativo agora' : 'Você: Até mais!'}</span></div></div>`).join('')}`;

document.querySelectorAll('[data-action]').forEach(button => {
  button.addEventListener('click', () => {
    const action = button.dataset.action;
    if (action === 'search') openDrawer('Pesquisa', searchHtml);
    if (action === 'notifications') openDrawer('Notificações', notificationsHtml);
    if (action === 'messages') openDrawer('Mensagens', messagesHtml);
    if (action === 'create') openModal(`<h2>Criar nova publicação</h2><div class="create-drop"><svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/></svg><br><button id="selectPhoto">Selecionar do computador</button><input id="photoInput" type="file" accept="image/*" hidden></div>`);
    if (action === 'reels') openModal(`<h2>Reels</h2><img class="full" src="https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=700&q=85" alt="Reel"><p>Explore vídeos curtos</p>`);
    if (action === 'more') openDrawer('Mais', `<button class="drawer-result">⚙️ &nbsp; Configurações</button><button class="drawer-result">◷ &nbsp; Sua atividade</button><button class="drawer-result">☆ &nbsp; Salvos</button><button class="drawer-result">☀ &nbsp; Alternar aparência</button>`);
  });
});

document.querySelectorAll('[data-view]').forEach(button => {
  button.addEventListener('click', () => {
    const view = button.dataset.view;
    document.querySelectorAll('[data-view]').forEach(b => b.classList.remove('active'));
    document.querySelectorAll(`[data-view="${view}"]`).forEach(b => b.classList.add('active'));
    if (view === 'explore') {
      openModal(`<h2>Explorar</h2><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:2px"><img class="full" src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=400&q=80" alt=""><img class="full" src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=400&q=80" alt=""><img class="full" src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=400&q=80" alt=""><img class="full" src="https://images.unsplash.com/photo-1533928298208-27ff66555d8d?auto=format&fit=crop&w=400&q=80" alt=""><img class="full" src="https://images.unsplash.com/photo-1497250681960-ef046c08a56e?auto=format&fit=crop&w=400&q=80" alt=""><img class="full" src="https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=400&q=80" alt=""></div>`);
    } else if (view === 'profile') {
      openModal(`<h2>seu_usuario</h2><img style="width:110px;height:110px;border-radius:50%;object-fit:cover" src="https://i.pravatar.cc/220?img=12" alt=""><div style="display:flex;justify-content:center;gap:30px;margin:20px"><span><strong>12</strong><br>publicações</span><span><strong>1.048</strong><br>seguidores</span><span><strong>342</strong><br>seguindo</span></div><button class="drawer-action">Editar perfil</button>`);
    } else closeDrawer();
  });
});

document.querySelectorAll('.like').forEach(button => {
  button.addEventListener('click', () => {
    const post = button.closest('.post');
    const liked = button.classList.toggle('liked');
    const likes = post.querySelector('.likes');
    const base = liked ? 1 : -1;
    if (!button.dataset.original) button.dataset.original = likes.textContent;
    likes.textContent = button.dataset.original.replace(/\d[\d.]*/, n => (Number(n.replaceAll('.','')) + base).toLocaleString('pt-BR'));
  });
});

document.querySelectorAll('.save').forEach(button => button.addEventListener('click', () => {
  button.classList.toggle('saved');
  showToast(button.classList.contains('saved') ? 'Salvo na coleção' : 'Removido dos salvos');
}));

document.querySelectorAll('.comment-form').forEach(form => {
  const input = form.querySelector('input');
  const publish = form.querySelector('button');
  input.addEventListener('input', () => publish.classList.toggle('ready', input.value.trim().length > 0));
});

document.addEventListener('submit', event => {
  const form = event.target.closest('.comment-form');
  if (!form) return;
  event.preventDefault();
  const input = form.querySelector('input');
  if (!input.value.trim()) return;
  const comments = form.closest('.post').querySelector('.comments');
  const p = document.createElement('p');
  p.innerHTML = `<strong>seu_usuario</strong> ${input.value.replace(/[<>&]/g, c => ({'<':'&lt;','>':'&gt;','&':'&amp;'}[c]))}`;
  comments.appendChild(p);
  input.value = '';
  form.querySelector('button').classList.remove('ready');
});

document.querySelectorAll('.suggestion button').forEach(button => button.addEventListener('click', () => {
  button.classList.toggle('following');
  button.textContent = button.classList.contains('following') ? 'Seguindo' : 'Seguir';
}));

document.querySelectorAll('.story').forEach(story => story.addEventListener('click', () => {
  const name = story.querySelector('small').textContent;
  const image = story.querySelector('img').src;
  openModal(`<h2 style="position:absolute;z-index:3;left:0;right:0;color:white;text-align:left;padding-left:16px;margin:14px 0">${name}</h2><img class="full" style="max-height:80vh;object-fit:cover" src="${image}" alt="Story">`);
}));

document.querySelectorAll('.post-menu').forEach(button => button.addEventListener('click', () => openModal(`<div style="padding:8px 0"><button class="drawer-result" style="width:100%;justify-content:center;color:#ed4956;font-weight:700">Denunciar</button><button class="drawer-result" style="width:100%;justify-content:center">Deixar de seguir</button><button class="drawer-result" style="width:100%;justify-content:center">Copiar link</button><button class="drawer-result modal-close-copy" style="width:100%;justify-content:center">Cancelar</button></div>`)));

document.querySelector('.drawer-close').addEventListener('click', closeDrawer);
document.querySelector('.modal-close').addEventListener('click', closeModal);
overlay.addEventListener('click', closeDrawer);
modal.addEventListener('click', event => {
  if (event.target === modal) closeModal();
  if (event.target.id === 'selectPhoto') document.getElementById('photoInput').click();
  if (event.target.classList.contains('modal-close-copy')) closeModal();
});

document.addEventListener('input', event => {
  if (event.target.id !== 'searchBox') return;
  const term = event.target.value.toLowerCase();
  document.getElementById('searchResults').innerHTML = people.filter(p => p[1].includes(term)).map(p => `<div class="drawer-result"><img src="${p[0]}" alt=""/><div><strong>${p[1]}</strong><span>${p[2]}</span></div></div>`).join('') || '<p>Nenhum resultado encontrado.</p>';
});
