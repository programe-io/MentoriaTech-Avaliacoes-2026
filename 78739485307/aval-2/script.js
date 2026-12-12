(() => {
  'use strict';

  /* ==========================================================
     Conecta — rede social de demonstração
     Tudo é salvo no localStorage do navegador.
     ========================================================== */

  const STORAGE_KEY = 'conecta.v1';
  const ME = 'me';

  /* ---------- Atalhos de DOM ---------- */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  function h(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  /* ---------- Dados iniciais ---------- */
  const minutes = (n) => Date.now() - n * 60 * 1000;

  function seedData() {
    const users = [
      { id: ME, name: 'Você', handle: '@voce', color: '#6c5ce7', story: 'Bom dia, mundo! ☀️' },
      { id: 'u1', name: 'Ana Beatriz', handle: '@anabeatriz', color: '#e056a0', story: 'Café, código e playlist nova ☕🎧' },
      { id: 'u2', name: 'Carlos Mendes', handle: '@carlosmendes', color: '#00a8a8', story: 'Treino feito. Próxima meta: 10 km 🏃' },
      { id: 'u3', name: 'Juliana Rocha', handle: '@juliarocha', color: '#f08a24', story: 'Ensaio de domingo na praia 🌊' },
      { id: 'u4', name: 'Rafael Lima', handle: '@rafalima', color: '#3d8bfd', story: 'Montando meu primeiro projeto open source 🚀' },
      { id: 'u5', name: 'Marina Costa', handle: '@marinacosta', color: '#2ea66a', story: 'Receita nova no forno 🍰' },
      { id: 'u6', name: 'Pedro Alves', handle: '@pedroalves', color: '#c0445a', story: 'Fim de semana de jogos 🎮' }
    ];

    const posts = [
      {
        id: 'p1', userId: 'u1', createdAt: minutes(12), image: null,
        text: 'Acabei de terminar meu primeiro projeto em JavaScript puro! Ninguém me avisou que mexer no DOM seria tão divertido 😄 #javascript #programacao',
        likes: ['u2', 'u4'], saved: false,
        comments: [
          { id: 'c1', userId: 'u4', text: 'Parabéns! Manda o link depois 👏', createdAt: minutes(8) }
        ]
      },
      {
        id: 'p2', userId: 'u3', createdAt: minutes(95), image: null,
        text: 'Nada como um domingo sem pressa. Livro, chá e silêncio 📖🍵 #domingo #leitura',
        likes: ['u1', 'u5', 'u6'], saved: false, comments: []
      },
      {
        id: 'p3', userId: 'u2', createdAt: minutes(60 * 5), image: null,
        text: 'Quem mais está treinando para a corrida de fim de ano? Preciso de companhia para os treinos de manhã! 🏃‍♂️ #corrida #saude',
        likes: ['u3'], saved: false,
        comments: [
          { id: 'c2', userId: 'u6', text: 'Eu topo, só não me peça para acordar às 5h 😅', createdAt: minutes(60 * 4) }
        ]
      },
      {
        id: 'p4', userId: 'u5', createdAt: minutes(60 * 22), image: null,
        text: 'Testei uma receita nova de bolo de laranja e deu muito certo. Se alguém quiser, passo a receita! 🍊 #receitas #culinaria',
        likes: ['u1', 'u2', 'u3', 'u4'], saved: false, comments: []
      },
      {
        id: 'p5', userId: 'u4', createdAt: minutes(60 * 30), image: null,
        text: 'Dica do dia: escreva o README antes do código. Seu eu do futuro agradece. #programacao #dicas',
        likes: ['u1'], saved: false, comments: []
      }
    ];

    return {
      users,
      posts,
      following: ['u1', 'u3'],
      seenStories: [],
      theme: 'light',
      filter: 'all',
      query: ''
    };
  }

  /* ---------- Estado ---------- */
  let state = load();

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return Object.assign(seedData(), JSON.parse(raw));
    } catch (e) { /* ignora dados corrompidos */ }
    return seedData();
  }

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      toast('Sem espaço para salvar. Tente usar uma imagem menor.');
    }
  }

  const userById = (id) => state.users.find((u) => u.id === id);
  const me = () => userById(ME);
  const uid = () => Math.random().toString(36).slice(2, 10);

  /* ---------- Utilidades ---------- */
  function timeAgo(ts) {
    const s = Math.floor((Date.now() - ts) / 1000);
    if (s < 45) return 'agora mesmo';
    const m = Math.floor(s / 60);
    if (m < 60) return `há ${Math.max(m, 1)} min`;
    const hrs = Math.floor(m / 60);
    if (hrs < 24) return `há ${hrs} h`;
    const d = Math.floor(hrs / 24);
    if (d < 7) return `há ${d} ${d === 1 ? 'dia' : 'dias'}`;
    return new Date(ts).toLocaleDateString('pt-BR');
  }

  function initials(name) {
    const parts = name.trim().split(/\s+/);
    return ((parts[0]?.[0] || '?') + (parts.length > 1 ? parts[parts.length - 1][0] : '')).toUpperCase();
  }

  function avatar(user, size = 44) {
    const a = h('div', 'avatar', initials(user.name));
    a.style.width = a.style.height = size + 'px';
    a.style.background = user.color;
    a.style.fontSize = Math.round(size * 0.38) + 'px';
    a.setAttribute('aria-hidden', 'true');
    return a;
  }

  let toastTimer;
  function toast(message) {
    const t = $('#toast');
    t.textContent = message;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2400);
  }

  const normalize = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

  // Texto com #hashtags clicáveis (sem innerHTML, então é seguro contra XSS)
  function renderText(text) {
    const frag = document.createDocumentFragment();
    text.split(/(#[\p{L}\p{N}_]+)/gu).forEach((part) => {
      if (/^#[\p{L}\p{N}_]+$/u.test(part)) {
        const tag = h('span', 'hashtag', part);
        tag.tabIndex = 0;
        tag.addEventListener('click', () => setQuery(part));
        tag.addEventListener('keydown', (e) => { if (e.key === 'Enter') setQuery(part); });
        frag.append(tag);
      } else if (part) {
        frag.append(document.createTextNode(part));
      }
    });
    return frag;
  }

  /* ---------- Filtro e busca ---------- */
  function visiblePosts() {
    const q = normalize(state.query.trim());

    return state.posts
      .filter((p) => {
        switch (state.filter) {
          case 'following': return state.following.includes(p.userId);
          case 'mine': return p.userId === ME;
          case 'liked': return p.likes.includes(ME);
          case 'saved': return p.saved;
          default: return true;
        }
      })
      .filter((p) => {
        if (!q) return true;
        const author = userById(p.userId);
        return normalize(p.text).includes(q) ||
               normalize(author.name).includes(q) ||
               normalize(author.handle).includes(q);
      })
      .sort((a, b) => b.createdAt - a.createdAt);
  }

  function setQuery(q) {
    state.query = q;
    $('#search').value = q;
    save();
    renderFeed();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function setFilter(filter) {
    state.filter = filter;
    save();
    renderNav();
    renderFeed();
  }

  /* ---------- Renderização: perfil ---------- */
  function renderProfile() {
    const user = me();
    const card = $('#profileCard');
    card.replaceChildren();

    card.append(avatar(user, 72));
    card.append(h('div', 'profile-name', user.name));
    card.append(h('div', 'profile-handle', user.handle));

    const stats = h('div', 'profile-stats');
    const myPosts = state.posts.filter((p) => p.userId === ME).length;
    [[myPosts, 'posts'], [state.following.length, 'seguindo'], [followersCount(), 'seguidores']]
      .forEach(([n, label]) => {
        const box = h('div');
        box.append(h('strong', '', String(n)), h('span', '', label));
        stats.append(box);
      });
    card.append(stats);

    const edit = h('button', 'small-btn', 'Editar nome');
    edit.addEventListener('click', editName);
    card.append(edit);

    const topAvatar = $('#topAvatar');
    topAvatar.replaceChildren(avatar(user, 38));
    $('#composerAvatar').replaceChildren(avatar(user, 44));
  }

  // Seguidores simulados: quem curtiu algum post seu + base fixa
  function followersCount() {
    const fans = new Set();
    state.posts.filter((p) => p.userId === ME).forEach((p) => p.likes.forEach((id) => fans.add(id)));
    return 12 + fans.size;
  }

  function editName() {
    const value = prompt('Como você quer ser chamado(a)?', me().name);
    if (value === null) return;
    const name = value.trim().slice(0, 30);
    if (!name) return toast('O nome não pode ficar vazio.');
    me().name = name;
    me().handle = '@' + (normalize(name).replace(/[^a-z0-9]+/g, '') || 'voce');
    save();
    renderAll();
    toast('Nome atualizado!');
  }

  /* ---------- Renderização: navegação ---------- */
  function renderNav() {
    $$('.nav-btn').forEach((btn) => btn.classList.toggle('active', btn.dataset.filter === state.filter));
  }

  /* ---------- Renderização: stories ---------- */
  function renderStories() {
    const box = $('#stories');
    box.replaceChildren();

    const ordered = [me(), ...state.users.filter((u) => u.id !== ME && state.following.includes(u.id)),
                     ...state.users.filter((u) => u.id !== ME && !state.following.includes(u.id))];

    ordered.forEach((user) => {
      const item = h('button', 'story');
      if (state.seenStories.includes(user.id)) item.classList.add('seen');
      const ring = h('div', 'story-ring');
      ring.append(avatar(user, 56));
      item.append(ring, h('span', '', user.id === ME ? 'Seu story' : user.name.split(' ')[0]));
      item.addEventListener('click', () => openStory(user));
      box.append(item);
    });
  }

  let storyTimer;
  const storyGradients = [
    'linear-gradient(160deg,#6c5ce7,#e056a0)',
    'linear-gradient(160deg,#00a8a8,#3d8bfd)',
    'linear-gradient(160deg,#f08a24,#c0445a)',
    'linear-gradient(160deg,#2ea66a,#00a8a8)'
  ];

  function openStory(user) {
    const modal = $('#storyModal');
    const view = $('#storyView');
    const bar = $('#storyBar');

    view.style.background = storyGradients[state.users.indexOf(user) % storyGradients.length];
    $('#storyAvatar').replaceChildren(avatar(user, 36));
    $('#storyName').textContent = user.name;
    $('#storyText').textContent = user.story;
    modal.hidden = false;

    // reinicia a barra de progresso
    bar.style.transition = 'none';
    bar.style.width = '0';
    void bar.offsetWidth;
    bar.style.transition = 'width 5s linear';
    bar.style.width = '100%';

    clearTimeout(storyTimer);
    storyTimer = setTimeout(closeStory, 5000);

    if (!state.seenStories.includes(user.id)) {
      state.seenStories.push(user.id);
      save();
      renderStories();
    }
  }

  function closeStory() {
    clearTimeout(storyTimer);
    $('#storyModal').hidden = true;
  }

  /* ---------- Renderização: feed ---------- */
  function renderFeed() {
    const feed = $('#feed');
    feed.replaceChildren();

    const info = $('#filterInfo');
    if (state.query.trim()) {
      info.hidden = false;
      info.replaceChildren();
      info.append(h('span', '', `Resultados para “${state.query}”`));
      const clear = h('button', '', 'Limpar');
      clear.addEventListener('click', () => setQuery(''));
      info.append(clear);
    } else {
      info.hidden = true;
    }

    const list = visiblePosts();

    if (!list.length) {
      const empty = h('div', 'card empty');
      empty.append(h('div', 'big', '🔎'), h('p', '', 'Nada por aqui ainda.'));
      feed.append(empty);
    } else {
      list.forEach((p) => feed.append(renderPost(p)));
    }

    renderTrending();
    renderProfile();
  }

  const openComments = new Set();

  function renderPost(post) {
    const author = userById(post.userId);
    const article = h('article', 'card post');

    /* cabeçalho */
    const head = h('div', 'post-head');
    head.append(avatar(author, 44));
    const meta = h('div', 'post-meta');
    meta.append(h('div', 'post-author', author.name));
    meta.append(h('div', 'post-time', `${author.handle} · ${timeAgo(post.createdAt)}`));
    head.append(meta);

    if (post.userId === ME) {
      const del = h('button', 'icon-btn', '🗑️');
      del.title = 'Excluir post';
      del.setAttribute('aria-label', 'Excluir post');
      del.addEventListener('click', () => {
        if (!confirm('Excluir este post?')) return;
        state.posts = state.posts.filter((p) => p.id !== post.id);
        save();
        renderFeed();
        toast('Post excluído.');
      });
      head.append(del);
    }
    article.append(head);

    /* conteúdo */
    if (post.text) {
      const p = h('p', 'post-text');
      p.append(renderText(post.text));
      article.append(p);
    }
    if (post.image) {
      const img = h('img', 'post-image');
      img.src = post.image;
      img.alt = 'Imagem publicada por ' + author.name;
      img.loading = 'lazy';
      article.append(img);
    }

    /* ações */
    const liked = post.likes.includes(ME);
    const actions = h('div', 'post-actions');

    const likeBtn = h('button', 'action' + (liked ? ' liked' : ''));
    const heart = h('span', 'heart', liked ? '❤️' : '🤍');
    likeBtn.append(heart, document.createTextNode(` ${post.likes.length}`));
    likeBtn.addEventListener('click', () => {
      post.likes = liked ? post.likes.filter((id) => id !== ME) : [...post.likes, ME];
      save();
      renderFeed();
    });

    const commentBtn = h('button', 'action', `💬 ${post.comments.length}`);
    commentBtn.addEventListener('click', () => {
      openComments.has(post.id) ? openComments.delete(post.id) : openComments.add(post.id);
      renderFeed();
    });

    const shareBtn = h('button', 'action', '↗️ Compartilhar');
    shareBtn.addEventListener('click', async () => {
      const text = `${author.name}: ${post.text}`;
      try {
        await navigator.clipboard.writeText(text);
        toast('Texto copiado para a área de transferência.');
      } catch (e) {
        toast('Não foi possível copiar o texto.');
      }
    });

    const saveBtn = h('button', 'action spacer' + (post.saved ? ' saved' : ''), post.saved ? '🔖 Salvo' : '🔖 Salvar');
    saveBtn.addEventListener('click', () => {
      post.saved = !post.saved;
      save();
      renderFeed();
      toast(post.saved ? 'Post salvo.' : 'Removido dos salvos.');
    });

    actions.append(likeBtn, commentBtn, shareBtn, saveBtn);
    article.append(actions);

    /* comentários */
    if (openComments.has(post.id)) article.append(renderComments(post));

    return article;
  }

  function renderComments(post) {
    const box = h('div', 'comments');

    post.comments.forEach((c) => {
      const author = userById(c.userId);
      const row = h('div', 'comment');
      row.append(avatar(author, 32));
      const body = h('div', 'comment-body');
      const title = h('div');
      title.append(h('strong', '', author.name), h('small', '', timeAgo(c.createdAt)));
      body.append(title, h('p', '', c.text));
      row.append(body);
      box.append(row);
    });

    const form = h('form', 'comment-form');
    const input = h('input');
    input.type = 'text';
    input.placeholder = 'Escreva um comentário...';
    input.maxLength = 200;
    input.setAttribute('aria-label', 'Escreva um comentário');
    const send = h('button', 'primary-btn', 'Enviar');
    send.type = 'submit';
    form.append(input, send);

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const text = input.value.trim();
      if (!text) return;
      post.comments.push({ id: uid(), userId: ME, text, createdAt: Date.now() });
      save();
      renderFeed();
    });

    box.append(form);
    return box;
  }

  /* ---------- Renderização: lateral direita ---------- */
  function renderSuggestions() {
    const list = $('#suggestions');
    list.replaceChildren();

    state.users.filter((u) => u.id !== ME).slice(0, 6).forEach((user) => {
      const following = state.following.includes(user.id);
      const li = h('li');
      li.append(avatar(user, 40));

      const info = h('div', 'info');
      info.append(h('strong', '', user.name), h('span', '', user.handle));
      li.append(info);

      const btn = h('button', 'small-btn' + (following ? ' following' : ''), following ? 'Seguindo' : 'Seguir');
      btn.addEventListener('click', () => {
        state.following = following
          ? state.following.filter((id) => id !== user.id)
          : [...state.following, user.id];
        save();
        renderSuggestions();
        renderStories();
        renderProfile();
        if (state.filter === 'following') renderFeed();
        toast(following ? `Você deixou de seguir ${user.name}.` : `Agora você segue ${user.name}!`);
      });
      li.append(btn);
      list.append(li);
    });
  }

  function renderTrending() {
    const counts = {};
    state.posts.forEach((p) => {
      (p.text.match(/#[\p{L}\p{N}_]+/gu) || []).forEach((tag) => {
        const key = tag.toLowerCase();
        counts[key] = (counts[key] || 0) + 1;
      });
    });

    const top = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 5);
    const list = $('#trending');
    list.replaceChildren();

    if (!top.length) {
      list.append(h('li', 'profile-handle', 'Nenhuma hashtag ainda.'));
      return;
    }

    top.forEach(([tag, n]) => {
      const li = h('li');
      const btn = h('button');
      btn.append(h('strong', '', tag), h('span', '', `${n} ${n === 1 ? 'post' : 'posts'}`));
      btn.addEventListener('click', () => setQuery(tag));
      li.append(btn);
      list.append(li);
    });
  }

  function renderAll() {
    renderProfile();
    renderNav();
    renderStories();
    renderFeed();
    renderSuggestions();
  }

  /* ---------- Compositor de posts ---------- */
  let pendingImage = null;
  const postText = $('#postText');
  const publishBtn = $('#publishBtn');

  function updateComposer() {
    const len = postText.value.length;
    $('#counter').textContent = `${len}/500`;
    publishBtn.disabled = !postText.value.trim() && !pendingImage;
  }

  postText.addEventListener('input', updateComposer);

  // Reduz a imagem antes de salvar, para não estourar o limite do localStorage
  function resizeImage(file, maxSize = 900) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = reject;
      reader.onload = () => {
        const img = new Image();
        img.onerror = reject;
        img.onload = () => {
          const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
          const canvas = document.createElement('canvas');
          canvas.width = Math.round(img.width * scale);
          canvas.height = Math.round(img.height * scale);
          canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL('image/jpeg', 0.78));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  $('#imageInput').addEventListener('change', async (e) => {
    const file = e.target.files[0];
    e.target.value = '';
    if (!file) return;
    if (!file.type.startsWith('image/')) return toast('Escolha um arquivo de imagem.');

    try {
      pendingImage = await resizeImage(file);
      $('#previewImg').src = pendingImage;
      $('#imagePreview').hidden = false;
      updateComposer();
    } catch (err) {
      toast('Não foi possível carregar a imagem.');
    }
  });

  $('#removeImg').addEventListener('click', () => {
    pendingImage = null;
    $('#imagePreview').hidden = true;
    updateComposer();
  });

  $('#composer').addEventListener('submit', (e) => {
    e.preventDefault();
    const text = postText.value.trim();
    if (!text && !pendingImage) return;

    state.posts.unshift({
      id: uid(),
      userId: ME,
      text,
      image: pendingImage,
      createdAt: Date.now(),
      likes: [],
      comments: [],
      saved: false
    });

    postText.value = '';
    pendingImage = null;
    $('#imagePreview').hidden = true;
    updateComposer();

    state.query = '';
    state.filter = 'all';
    $('#search').value = '';
    save();
    renderNav();
    renderFeed();
    toast('Post publicado!');
  });

  /* ---------- Eventos gerais ---------- */
  $('#nav').addEventListener('click', (e) => {
    const btn = e.target.closest('.nav-btn');
    if (btn) setFilter(btn.dataset.filter);
  });

  let searchTimer;
  $('#search').addEventListener('input', (e) => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      state.query = e.target.value;
      save();
      renderFeed();
    }, 200);
  });

  $('#storyClose').addEventListener('click', closeStory);
  $('#storyModal').addEventListener('click', (e) => { if (e.target.id === 'storyModal') closeStory(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeStory(); });

  /* ---------- Tema ---------- */
  function applyTheme() {
    document.documentElement.dataset.theme = state.theme;
    $('#themeBtn').textContent = state.theme === 'dark' ? '☀️' : '🌙';
  }

  $('#themeBtn').addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    save();
    applyTheme();
  });

  /* ---------- Início ---------- */
  $('#search').value = state.query;
  applyTheme();
  updateComposer();
  renderAll();

  // atualiza os "há X min" a cada minuto
  // (pula a atualização se a pessoa estiver digitando um comentário)
  setInterval(() => {
    if (document.activeElement && document.activeElement.closest('#feed')) return;
    renderFeed();
  }, 60 * 1000);
})();