(() => {
  'use strict';

  /* ==========================================================
     Nimbus — microblog de demonstração
     Tudo é salvo no localStorage do navegador.
     ========================================================== */

  const KEY = 'nimbus.v1';
  const ME = 'me';
  const MAX_LEN = 280;

  /* ---------- Atalhos ---------- */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  function h(tag, cls, text) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  }

  const ago = (min) => Date.now() - min * 60 * 1000;
  const uid = () => Math.random().toString(36).slice(2, 10);
  const norm = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

  /* ---------- Dados iniciais ---------- */
  function seed() {
    const users = [
      { id: ME, name: 'Você', handle: '@voce', emoji: '😎', color: '#0ea5e9', bio: 'Explorando o Nimbus por aqui ☁️' },
      { id: 'u1', name: 'Luna Prado', handle: '@lunaprado', emoji: '🦊', color: '#f97316', bio: 'Designer, gateira e viciada em café.' },
      { id: 'u2', name: 'Theo Barros', handle: '@theobarros', emoji: '🐼', color: '#64748b', bio: 'Dev backend. Opiniões fortes sobre tabs vs espaços.' },
      { id: 'u3', name: 'Bia Nogueira', handle: '@bianogueira', emoji: '🦉', color: '#8b5cf6', bio: 'Noturna por natureza. Livros e séries.' },
      { id: 'u4', name: 'Davi Moraes', handle: '@davimoraes', emoji: '🐙', color: '#ec4899', bio: 'Músico amador e cozinheiro de domingo.' },
      { id: 'u5', name: 'Clara Freitas', handle: '@clarafreitas', emoji: '🐬', color: '#06b6d4', bio: 'Bióloga marinha. Sim, eu amo o mar.' },
      { id: 'u6', name: 'Otávio Reis', handle: '@otavioreis', emoji: '🦁', color: '#eab308', bio: 'Treinador de basquete e torcedor roxo.' }
    ];

    const posts = [
      {
        id: 'p1', userId: 'u2', createdAt: ago(7),
        text: 'Regra de ouro do desenvolvimento: se funcionou de primeira, desconfie. #programacao #dev',
        likes: ['u1', 'u4', 'u5'], reposts: ['u1'], replies: [
          { id: 'r1', userId: 'u1', text: 'Sempre. Meu código só confia em mim depois do terceiro erro 😂', createdAt: ago(5) }
        ], bookmarked: false, poll: null
      },
      {
        id: 'p2', userId: 'u1', createdAt: ago(48),
        text: 'Decisão importante da semana: qual será o primeiro projeto de 2027?',
        likes: ['u3'], reposts: [], replies: [], bookmarked: false,
        poll: {
          options: [
            { text: 'App de hábitos', votes: ['u2', 'u3'] },
            { text: 'Site de receitas', votes: ['u4'] },
            { text: 'Jogo simples', votes: ['u5', 'u6'] }
          ]
        }
      },
      {
        id: 'p3', userId: 'u5', createdAt: ago(60 * 3),
        text: 'Hoje vi golfinhos a menos de 20 metros do barco. Nenhuma tela do mundo substitui isso 🐬🌊 #natureza #mar',
        likes: ['u1', 'u2', 'u3', 'u4', 'u6'], reposts: ['u3', 'u4'], replies: [], bookmarked: false, poll: null
      },
      {
        id: 'p4', userId: 'u4', createdAt: ago(60 * 7),
        text: 'Aprendi uma música nova no violão em duas horas e esqueci em dez minutos. Rotina de músico. 🎸 #musica',
        likes: ['u6'], reposts: [], replies: [
          { id: 'r2', userId: 'u3', text: 'Repetição é tudo! Tenta de novo amanhã.', createdAt: ago(60 * 6) }
        ], bookmarked: false, poll: null
      },
      {
        id: 'p5', userId: 'u6', createdAt: ago(60 * 20),
        text: 'Jogo de ontem foi daqueles de roer unha até o último segundo. Que partida! 🏀 #basquete',
        likes: ['u2', 'u4'], reposts: ['u2'], replies: [], bookmarked: false, poll: null
      },
      {
        id: 'p6', userId: 'u3', createdAt: ago(60 * 28),
        text: 'Dica de leitura: comece o livro, não goste, largue, volte seis meses depois e ame. Funciona. 📚 #livros',
        likes: ['u1', 'u5'], reposts: [], replies: [], bookmarked: false, poll: null
      }
    ];

    const chats = {
      u1: [{ from: 'u1', text: 'Oi! Viu a enquete que eu postei? Quero muito a sua opinião 😄', at: ago(30) }],
      u2: [{ from: 'u2', text: 'Bem-vindo ao Nimbus!', at: ago(60 * 24) }],
      u3: []
    };

    return {
      users, posts, chats,
      following: ['u1', 'u2', 'u5'],
      unread: { u1: 1 },
      theme: 'light', view: 'home', tab: 'foryou', query: ''
    };
  }

  /* ---------- Estado ---------- */
  let state = load();

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) return Object.assign(seed(), JSON.parse(raw));
    } catch (e) { /* dados corrompidos: recomeça do zero */ }
    return seed();
  }

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); }
    catch (e) { toast('Não foi possível salvar os dados.'); }
  }

  const userById = (id) => state.users.find((u) => u.id === id);
  const me = () => userById(ME);

  /* ---------- Utilidades de interface ---------- */
  function timeAgo(ts) {
    const s = Math.floor((Date.now() - ts) / 1000);
    if (s < 45) return 'agora';
    const m = Math.floor(s / 60);
    if (m < 60) return `${Math.max(m, 1)} min`;
    const hrs = Math.floor(m / 60);
    if (hrs < 24) return `${hrs} h`;
    const d = Math.floor(hrs / 24);
    if (d < 7) return `${d} d`;
    return new Date(ts).toLocaleDateString('pt-BR', { day: 'numeric', month: 'short' });
  }

  function avatar(user, size = 46) {
    const a = h('div', 'avatar', user.emoji);
    a.style.width = a.style.height = size + 'px';
    a.style.fontSize = Math.round(size * 0.5) + 'px';
    a.style.background = `color-mix(in srgb, ${user.color} 28%, transparent)`;
    a.style.boxShadow = `inset 0 0 0 2px ${user.color}`;
    a.setAttribute('aria-hidden', 'true');
    return a;
  }

  let toastTimer;
  function toast(msg) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2300);
  }

  // Texto com #hashtags e @menções (sem innerHTML: seguro contra XSS)
  function richText(text) {
    const frag = document.createDocumentFragment();
    text.split(/(#[\p{L}\p{N}_]+|@[\p{L}\p{N}_]+)/gu).forEach((part) => {
      if (!part) return;
      if (part[0] === '#' && part.length > 1) {
        const tag = h('span', 'tag', part);
        tag.tabIndex = 0;
        tag.addEventListener('click', () => search(part));
        tag.addEventListener('keydown', (e) => { if (e.key === 'Enter') search(part); });
        frag.append(tag);
      } else if (part[0] === '@' && part.length > 1) {
        frag.append(h('span', 'mention', part));
      } else {
        frag.append(document.createTextNode(part));
      }
    });
    return frag;
  }

  const score = (p) => p.likes.length + p.reposts.length * 2 + p.replies.length * 2 + (p.poll ? 2 : 0);

  /* ---------- Lista de posts conforme a tela ---------- */
  function visiblePosts() {
    const q = norm(state.query.trim());
    let list = state.posts.slice();

    if (state.view === 'home' && state.tab === 'following') {
      list = list.filter((p) => state.following.includes(p.userId) || p.userId === ME);
    } else if (state.view === 'bookmarks') {
      list = list.filter((p) => p.bookmarked);
    } else if (state.view === 'profile') {
      list = list.filter((p) => p.userId === ME);
    }

    if (q) {
      list = list.filter((p) => {
        const a = userById(p.userId);
        return norm(p.text).includes(q) || norm(a.name).includes(q) || norm(a.handle).includes(q);
      });
    }

    if (state.view === 'explore') list.sort((a, b) => score(b) - score(a) || b.createdAt - a.createdAt);
    else list.sort((a, b) => b.createdAt - a.createdAt);

    return list;
  }

  function search(q) {
    state.query = q;
    if (state.view === 'bookmarks' || state.view === 'profile') state.view = 'explore';
    $('#search').value = q;
    save();
    renderAll();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function setView(view) {
    state.view = view;
    save();
    renderAll();
    window.scrollTo({ top: 0 });
  }

  /* ---------- Renderização: estrutura ---------- */
  const titles = { home: 'Início', explore: 'Explorar', bookmarks: 'Salvos', profile: 'Perfil' };

  function renderChrome() {
    $('#viewTitle').textContent = titles[state.view];
    $('#tabs').hidden = state.view !== 'home';
    $$('#tabs .tab').forEach((t) => t.classList.toggle('active', t.dataset.tab === state.tab));
    $$('#mainNav [data-view]').forEach((b) => b.classList.toggle('active', b.dataset.view === state.view));
    $('#composer').hidden = !(state.view === 'home' || state.view === 'profile');

    const u = me();
    $('#composerAvatar').replaceChildren(avatar(u, 46));

    const chip = $('#meChip');
    chip.replaceChildren(avatar(u, 40));
    const who = h('div', 'who');
    who.append(h('strong', '', u.name), h('span', '', u.handle));
    chip.append(who);

    const unread = Object.values(state.unread).reduce((a, b) => a + b, 0);
    const badge = $('#dmBadge');
    badge.hidden = unread === 0;
    badge.textContent = String(unread);

    $('#themeBtn').textContent = state.theme === 'dark' ? '☀️' : '🌙';
    document.documentElement.dataset.theme = state.theme;
  }

  function renderProfileBanner() {
    const box = $('#profileBanner');
    box.replaceChildren();
    if (state.view !== 'profile') return;

    const u = me();
    const card = h('section', 'profile-banner');
    card.append(h('div', 'cover'));

    const body = h('div', 'body');
    const top = h('div', 'top');
    top.append(avatar(u, 84));
    const edit = h('button', 'outline-btn', 'Editar perfil');
    edit.addEventListener('click', editProfile);
    top.append(edit);
    body.append(top);

    body.append(h('h2', '', u.name), h('div', 'handle', u.handle), h('p', 'bio', u.bio));

    const mine = state.posts.filter((p) => p.userId === ME);
    const likes = mine.reduce((n, p) => n + p.likes.length, 0);
    const stats = h('div', 'stats');
    [[mine.length, 'posts'], [state.following.length, 'seguindo'], [likes, 'curtidas recebidas']].forEach(([n, label]) => {
      const s = h('span');
      s.append(h('strong', '', String(n)), document.createTextNode(' ' + label));
      stats.append(s);
    });
    body.append(stats);

    card.append(body);
    box.append(card);
  }

  function editProfile() {
    const name = prompt('Seu nome:', me().name);
    if (name === null) return;
    const clean = name.trim().slice(0, 30);
    if (!clean) return toast('O nome não pode ficar vazio.');

    const bio = prompt('Sua bio:', me().bio);
    me().name = clean;
    me().handle = '@' + (norm(clean).replace(/[^a-z0-9]+/g, '') || 'voce');
    if (bio !== null) me().bio = bio.trim().slice(0, 120);

    save();
    renderAll();
    toast('Perfil atualizado!');
  }

  /* ---------- Renderização: feed ---------- */
  const openReplies = new Set();

  function renderFeed() {
    const feed = $('#feed');
    feed.replaceChildren();

    const bar = $('#infoBar');
    if (state.query.trim()) {
      bar.hidden = false;
      bar.replaceChildren(h('span', '', `Resultados para “${state.query}”`));
      const clear = h('button', '', 'Limpar');
      clear.addEventListener('click', () => search(''));
      bar.append(clear);
    } else {
      bar.hidden = true;
    }

    const list = visiblePosts();
    if (!list.length) {
      const empty = h('div', 'empty');
      const msgs = {
        bookmarks: 'Você ainda não salvou nenhum post.',
        profile: 'Você ainda não postou nada. Que tal começar?',
        home: state.tab === 'following' ? 'Quem você segue ainda não postou nada.' : 'Nada por aqui ainda.',
        explore: 'Nenhum resultado encontrado.'
      };
      empty.append(h('div', 'big', '🌤️'), h('p', '', msgs[state.view]));
      feed.append(empty);
    } else {
      list.forEach((p) => feed.append(renderPost(p)));
    }
  }

  function renderPost(post) {
    const author = userById(post.userId);
    const art = h('article', 'post');
    art.append(avatar(author, 46));

    const main = h('div', 'post-main');

    if (post.reposts.includes(ME)) main.append(h('div', 'repost-label', '🔁 Você repostou'));

    const head = h('div', 'post-head');
    head.append(h('span', 'name', author.name), h('span', 'meta', `${author.handle} · ${timeAgo(post.createdAt)}`));
    if (post.userId === ME) {
      const del = h('button', 'del', '✕');
      del.title = 'Excluir post';
      del.setAttribute('aria-label', 'Excluir post');
      del.addEventListener('click', () => {
        if (!confirm('Excluir este post?')) return;
        state.posts = state.posts.filter((p) => p.id !== post.id);
        save();
        renderAll();
        toast('Post excluído.');
      });
      head.append(del);
    }
    main.append(head);

    const text = h('p', 'post-text');
    text.append(richText(post.text));
    main.append(text);

    if (post.poll) main.append(renderPoll(post));

    /* ações */
    const liked = post.likes.includes(ME);
    const reposted = post.reposts.includes(ME);
    const actions = h('div', 'actions');

    const replyBtn = actionBtn('act', '💬', post.replies.length);
    replyBtn.addEventListener('click', () => {
      openReplies.has(post.id) ? openReplies.delete(post.id) : openReplies.add(post.id);
      renderFeed();
    });

    const repostBtn = actionBtn('act' + (reposted ? ' reposted' : ''), '🔁', post.reposts.length);
    repostBtn.addEventListener('click', () => {
      post.reposts = reposted ? post.reposts.filter((id) => id !== ME) : [...post.reposts, ME];
      save();
      renderFeed();
      toast(reposted ? 'Repost desfeito.' : 'Repostado!');
    });

    const likeBtn = actionBtn('act' + (liked ? ' liked' : ''), liked ? '❤️' : '🤍', post.likes.length);
    likeBtn.addEventListener('click', () => {
      post.likes = liked ? post.likes.filter((id) => id !== ME) : [...post.likes, ME];
      save();
      renderFeed();
    });

    const markBtn = actionBtn('act' + (post.bookmarked ? ' marked' : ''), '🔖', '');
    markBtn.setAttribute('aria-label', post.bookmarked ? 'Remover dos salvos' : 'Salvar post');
    markBtn.addEventListener('click', () => {
      post.bookmarked = !post.bookmarked;
      save();
      renderAll();
      toast(post.bookmarked ? 'Salvo nos favoritos.' : 'Removido dos salvos.');
    });

    const shareBtn = actionBtn('act', '↗️', '');
    shareBtn.setAttribute('aria-label', 'Copiar texto do post');
    shareBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(`${author.name} (${author.handle}): ${post.text}`);
        toast('Texto copiado.');
      } catch (e) {
        toast('Não foi possível copiar.');
      }
    });

    actions.append(replyBtn, repostBtn, likeBtn, markBtn, shareBtn);
    main.append(actions);

    if (openReplies.has(post.id)) main.append(renderReplies(post));

    art.append(main);
    return art;
  }

  function actionBtn(cls, icon, count) {
    const b = h('button', cls);
    b.append(h('span', 'i', icon));
    if (count !== '') b.append(h('span', '', String(count)));
    return b;
  }

  function renderPoll(post) {
    const poll = post.poll;
    const box = h('div', 'poll');
    const total = poll.options.reduce((n, o) => n + o.votes.length, 0);
    const mine = poll.options.findIndex((o) => o.votes.includes(ME));
    const voted = mine >= 0;

    poll.options.forEach((opt, i) => {
      const pct = total ? Math.round((opt.votes.length / total) * 100) : 0;
      const b = h('button', 'poll-opt' + (voted ? ' voted' : '') + (i === mine ? ' mine' : ''));
      if (voted) {
        const fill = h('span', 'fill');
        fill.style.width = pct + '%';
        b.append(fill);
      }
      b.append(h('span', 'lbl', (i === mine ? '✓ ' : '') + opt.text));
      if (voted) b.append(h('span', 'pct', pct + '%'));
      b.addEventListener('click', () => {
        if (voted) return;
        opt.votes.push(ME);
        save();
        renderFeed();
      });
      box.append(b);
    });

    box.append(h('div', 'poll-meta', `${total} ${total === 1 ? 'voto' : 'votos'}${voted ? ' · você votou' : ' · toque para votar'}`));
    return box;
  }

  function renderReplies(post) {
    const box = h('div', 'replies');

    post.replies.forEach((r) => {
      const a = userById(r.userId);
      const row = h('div', 'reply');
      row.append(avatar(a, 32));
      const bubble = h('div', 'bubble');
      const title = h('div');
      title.append(h('strong', '', a.name), h('small', '', timeAgo(r.createdAt)));
      bubble.append(title, h('p', '', r.text));
      row.append(bubble);
      box.append(row);
    });

    const form = h('form', 'reply-form');
    const input = h('input');
    input.type = 'text';
    input.placeholder = 'Poste sua resposta';
    input.maxLength = 200;
    input.setAttribute('aria-label', 'Sua resposta');
    const send = h('button', '', 'Responder');
    send.type = 'submit';
    form.append(input, send);
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const t = input.value.trim();
      if (!t) return;
      post.replies.push({ id: uid(), userId: ME, text: t, createdAt: Date.now() });
      save();
      renderFeed();
    });
    box.append(form);
    return box;
  }

  /* ---------- Renderização: coluna direita ---------- */
  function renderRail() {
    // assuntos do momento
    const counts = {};
    state.posts.forEach((p) => {
      (p.text.match(/#[\p{L}\p{N}_]+/gu) || []).forEach((t) => {
        const k = t.toLowerCase();
        counts[k] = (counts[k] || 0) + 1;
      });
    });
    const top = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 5);
    const tr = $('#trending');
    tr.replaceChildren();
    if (!top.length) tr.append(h('li', 'legal', 'Nenhum assunto em alta.'));
    top.forEach(([tag, n]) => {
      const li = h('li');
      const b = h('button');
      b.append(h('strong', '', tag), h('small', '', `${n} ${n === 1 ? 'post' : 'posts'}`));
      b.addEventListener('click', () => search(tag));
      li.append(b);
      tr.append(li);
    });

    // sugestões de quem seguir
    const sg = $('#suggestions');
    sg.replaceChildren();
    state.users.filter((u) => u.id !== ME).slice(0, 6).forEach((u) => {
      const on = state.following.includes(u.id);
      const li = h('li');
      li.append(avatar(u, 40));
      const info = h('div', 'info');
      info.append(h('strong', '', u.name), h('span', '', u.handle));
      li.append(info);
      const btn = h('button', 'follow-btn' + (on ? ' on' : ''), on ? 'Seguindo' : 'Seguir');
      btn.addEventListener('click', () => {
        state.following = on ? state.following.filter((id) => id !== u.id) : [...state.following, u.id];
        save();
        renderAll();
        toast(on ? `Você deixou de seguir ${u.name}.` : `Você segue ${u.name} agora!`);
      });
      li.append(btn);
      sg.append(li);
    });
  }

  function renderAll() {
    renderChrome();
    renderProfileBanner();
    renderFeed();
    renderRail();
  }

  /* ---------- Compositor ---------- */
  const postText = $('#postText');
  const postBtn = $('#postBtn');
  let pollOn = false;

  function pollValues() {
    return $$('#pollInputs input').map((i) => i.value.trim()).filter(Boolean);
  }

  function updateComposer() {
    const len = postText.value.length;
    const left = MAX_LEN - len;
    $('#ring').style.setProperty('--p', String((len / MAX_LEN) * 100));
    const count = $('#count');
    count.textContent = String(left);
    count.classList.toggle('warn', left <= 20);

    const pollOk = !pollOn || pollValues().length >= 2;
    postBtn.disabled = !postText.value.trim() || !pollOk;
  }

  function buildPollInputs() {
    const wrap = $('#pollInputs');
    wrap.replaceChildren();
    for (let i = 0; i < 2; i++) addPollInput();
  }

  function addPollInput() {
    const wrap = $('#pollInputs');
    if (wrap.children.length >= 4) return toast('Máximo de 4 opções.');
    const input = h('input');
    input.type = 'text';
    input.maxLength = 40;
    input.placeholder = `Opção ${wrap.children.length + 1}`;
    input.addEventListener('input', updateComposer);
    wrap.append(input);
  }

  function setPoll(on) {
    pollOn = on;
    $('#pollEdit').hidden = !on;
    $('#pollToggle').classList.toggle('on', on);
    if (on) buildPollInputs();
    updateComposer();
  }

  postText.addEventListener('input', updateComposer);
  $('#pollToggle').addEventListener('click', () => setPoll(!pollOn));
  $('#removePoll').addEventListener('click', () => setPoll(false));
  $('#addOption').addEventListener('click', () => { addPollInput(); updateComposer(); });

  $('#emojiTools').addEventListener('click', (e) => {
    const b = e.target.closest('[data-emoji]');
    if (!b || postText.value.length >= MAX_LEN) return;
    const start = postText.selectionStart;
    const end = postText.selectionEnd;
    postText.setRangeText(b.dataset.emoji, start, end, 'end');
    postText.focus();
    updateComposer();
  });

  $('#composer').addEventListener('submit', (e) => {
    e.preventDefault();
    const text = postText.value.trim();
    if (!text) return;

    const options = pollOn ? pollValues() : [];
    if (pollOn && options.length < 2) return toast('Uma enquete precisa de pelo menos 2 opções.');

    state.posts.unshift({
      id: uid(), userId: ME, text, createdAt: Date.now(),
      likes: [], reposts: [], replies: [], bookmarked: false,
      poll: pollOn ? { options: options.map((t) => ({ text: t, votes: [] })) } : null
    });

    postText.value = '';
    setPoll(false);
    state.query = '';
    $('#search').value = '';
    if (state.view !== 'profile') { state.view = 'home'; state.tab = 'foryou'; }
    save();
    renderAll();
    toast('Post publicado!');
  });

  $('#ctaPost').addEventListener('click', () => {
    if (state.view !== 'home' && state.view !== 'profile') setView('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    postText.focus();
  });

  /* ---------- Navegação, abas e busca ---------- */
  $('#mainNav').addEventListener('click', (e) => {
    const b = e.target.closest('[data-view]');
    if (b) setView(b.dataset.view);
  });

  $('#tabs').addEventListener('click', (e) => {
    const t = e.target.closest('[data-tab]');
    if (!t) return;
    state.tab = t.dataset.tab;
    save();
    renderAll();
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

  $('#themeBtn').addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    save();
    renderChrome();
  });

  /* ---------- Mensagens diretas ---------- */
  let activeChat = null;
  const replies = [
    'Haha, boa! 😄', 'Verdade, concordo totalmente.', 'Me conta mais sobre isso!',
    'Combinado 👍', 'Vi aqui, já te respondo com calma.', 'Que legal! Adorei a ideia.',
    'Hmm, nunca tinha pensado por esse lado.', 'Bora marcar um café? ☕'
  ];

  function openDM() {
    $('#dmOverlay').hidden = false;
    renderDMList();
    renderChat();
  }

  function closeDM() {
    $('#dmOverlay').hidden = true;
    activeChat = null;
    $('#dm').classList.remove('chat-open');
    renderChrome();
  }

  function lastMessage(id) {
    const msgs = state.chats[id] || [];
    return msgs[msgs.length - 1];
  }

  function renderDMList() {
    const ul = $('#dmUsers');
    ul.replaceChildren();
    state.users.filter((u) => u.id !== ME).forEach((u) => {
      const li = h('li');
      const b = h('button', activeChat === u.id ? 'active' : '');
      b.append(avatar(u, 42));
      const txt = h('div', 'txt');
      const last = lastMessage(u.id);
      txt.append(h('strong', '', u.name), h('span', '', last ? (last.from === ME ? 'Você: ' : '') + last.text : 'Iniciar conversa'));
      b.append(txt);
      if (state.unread[u.id]) b.append(h('span', 'dot'));
      b.addEventListener('click', () => {
        activeChat = u.id;
        delete state.unread[u.id];
        save();
        $('#dm').classList.add('chat-open');
        renderDMList();
        renderChat();
        renderChrome();
      });
      li.append(b);
      ul.append(li);
    });
  }

  function renderChat(typing = false) {
    const box = $('#dmChat');
    box.replaceChildren();

    if (!activeChat) {
      const empty = h('div', 'chat-empty');
      empty.append(h('div', 'big', '✉️'), h('p', '', 'Escolha uma conversa para começar.'));
      empty.firstChild.style.fontSize = '2.6rem';
      box.append(empty);
      return;
    }

    const u = userById(activeChat);
    const head = h('div', 'chat-head');
    const back = h('button', 'x-btn back', '←');
    back.setAttribute('aria-label', 'Voltar');
    back.addEventListener('click', () => {
      activeChat = null;
      $('#dm').classList.remove('chat-open');
      renderDMList();
      renderChat();
    });
    head.append(back, avatar(u, 38));
    const who = h('div');
    who.append(h('strong', '', u.name), document.createElement('br'), h('small', '', u.handle));
    head.append(who);
    box.append(head);

    const body = h('div', 'chat-body');
    const msgs = state.chats[activeChat] || [];
    if (!msgs.length) body.append(h('div', 'chat-empty', `Diga oi para ${u.name.split(' ')[0]}! 👋`));
    msgs.forEach((m) => body.append(h('div', 'msg' + (m.from === ME ? ' mine' : ''), m.text)));
    if (typing) body.append(h('div', 'msg typing', 'digitando…'));
    box.append(body);
    body.scrollTop = body.scrollHeight;

    const form = h('form', 'chat-form');
    const input = h('input');
    input.type = 'text';
    input.placeholder = 'Escreva uma mensagem';
    input.maxLength = 300;
    input.setAttribute('aria-label', 'Mensagem');
    const send = h('button', '', 'Enviar');
    send.type = 'submit';
    form.append(input, send);
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const t = input.value.trim();
      if (!t) return;
      sendMessage(activeChat, t);
    });
    box.append(form);
    input.focus();
  }

  function sendMessage(userId, text) {
    (state.chats[userId] = state.chats[userId] || []).push({ from: ME, text, at: Date.now() });
    save();
    renderDMList();
    renderChat(true);

    setTimeout(() => {
      const reply = replies[Math.floor(Math.random() * replies.length)];
      state.chats[userId].push({ from: userId, text: reply, at: Date.now() });
      if (activeChat !== userId || $('#dmOverlay').hidden) state.unread[userId] = (state.unread[userId] || 0) + 1;
      save();
      if (!$('#dmOverlay').hidden) {
        renderDMList();
        if (activeChat === userId) renderChat(false);
      }
      renderChrome();
    }, 1300);
  }

  $('#dmOpen').addEventListener('click', openDM);
  $('#dmClose').addEventListener('click', closeDM);
  $('#dmOverlay').addEventListener('click', (e) => { if (e.target.id === 'dmOverlay') closeDM(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !$('#dmOverlay').hidden) closeDM(); });

  /* ---------- Início ---------- */
  $('#search').value = state.query;
  updateComposer();
  renderAll();

  // atualiza os tempos ("7 min", "3 h") sem atrapalhar quem está digitando
  setInterval(() => {
    const el = document.activeElement;
    if (el && el.closest('#feed')) return;
    renderFeed();
  }, 60 * 1000);
})();