'use strict';

/* Todo o código roda só depois que o HTML terminar de carregar.
   Assim funciona mesmo se o site colocar o JavaScript antes do HTML. */
function iniciarApp() {
    /* =========================================================
       UTILITÁRIOS
       ========================================================= */

    const $ = (selector, root = document) => root.querySelector(selector);
    const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

    const avatar = (n) => `https://i.pravatar.cc/150?img=${n}`;
    const photo = (id) => `https://picsum.photos/id/${id}/1080/1080`;
    const hoursAgo = (h) => Date.now() - h * 3600 * 1000;

    const numberFormat = new Intl.NumberFormat('pt-BR');
    const relativeTime = new Intl.RelativeTimeFormat('pt-BR', { numeric: 'auto' });

    function timeAgo(timestamp) {
        const seconds = Math.round((timestamp - Date.now()) / 1000);
        const abs = Math.abs(seconds);
        if (abs < 45) return 'agora';
        if (abs < 3600) return relativeTime.format(Math.round(seconds / 60), 'minute');
        if (abs < 86400) return relativeTime.format(Math.round(seconds / 3600), 'hour');
        if (abs < 604800) return relativeTime.format(Math.round(seconds / 86400), 'day');
        return new Date(timestamp).toLocaleDateString('pt-BR', { day: 'numeric', month: 'short' });
    }

    function plural(n, singular, pluralWord) {
        return `${numberFormat.format(n)} ${n === 1 ? singular : pluralWord}`;
    }

    /** Cria elementos de forma segura (o texto nunca é interpretado como HTML). */
    function h(tag, props = {}, ...children) {
        const el = document.createElement(tag);
        for (const [key, value] of Object.entries(props)) {
            if (value == null || value === false) continue;
            if (key === 'class') el.className = value;
            else if (key === 'dataset') Object.assign(el.dataset, value);
            else el.setAttribute(key, value === true ? '' : value);
        }
        el.append(...children.flat().filter((c) => c != null && c !== false));
        return el;
    }

    const SVG_NS = 'http://www.w3.org/2000/svg';

    function icon(name) {
        const svg = document.createElementNS(SVG_NS, 'svg');
        svg.setAttribute('class', 'icon');
        svg.setAttribute('aria-hidden', 'true');
        const use = document.createElementNS(SVG_NS, 'use');
        use.setAttribute('href', `#i-${name}`);
        svg.append(use);
        return svg;
    }

    function setIcon(svg, name) {
        svg.querySelector('use').setAttribute('href', `#i-${name}`);
    }

    function debounce(fn, delay) {
        let timer;
        return (...args) => {
            clearTimeout(timer);
            timer = setTimeout(() => fn(...args), delay);
        };
    }

    /** Texto com #hashtags destacadas. */
    function richText(text) {
        const fragment = document.createDocumentFragment();
        text.split(/(#[\p{L}\p{N}_]+)/u).forEach((part) => {
            if (!part) return;
            fragment.append(part.startsWith('#') ? h('span', { class: 'hashtag' }, part) : part);
        });
        return fragment;
    }

    /* =========================================================
       DADOS INICIAIS
       ========================================================= */

    const ME = {
        username: 'seuusuario',
        name: 'Seu Nome',
        avatar: avatar(12),
        bio: 'Compartilhando momentos ✨\nProjeto feito com HTML, CSS e JavaScript.',
        followers: 248,
    };

    const USERS = {
        'ana.viagens':   { name: 'Ana Souza',     avatar: avatar(5) },
        'lucas.foto':    { name: 'Lucas Lima',    avatar: avatar(13) },
        'marina.chef':   { name: 'Marina Alves',  avatar: avatar(9) },
        'pedro.trilhas': { name: 'Pedro Rocha',   avatar: avatar(15) },
        'julia.arte':    { name: 'Júlia Mendes',  avatar: avatar(20) },
        'rafa.dev':      { name: 'Rafael Costa',  avatar: avatar(33) },
        'bia.pets':      { name: 'Beatriz Nunes', avatar: avatar(25) },
        'cafe.do.ze':    { name: 'Café do Zé',    avatar: avatar(60) },
    };

    function getUser(username) {
        if (username === ME.username) return ME;
        return USERS[username] || { name: username, avatar: avatar(1) };
    }

    const STORIES = [
        { user: 'ana.viagens',   createdAt: hoursAgo(1),  items: [photo(1015), photo(1036)] },
        { user: 'lucas.foto',    createdAt: hoursAgo(3),  items: [photo(1043)] },
        { user: 'marina.chef',   createdAt: hoursAgo(5),  items: [photo(292), photo(429)] },
        { user: 'pedro.trilhas', createdAt: hoursAgo(7),  items: [photo(1018), photo(1039), photo(1044)] },
        { user: 'julia.arte',    createdAt: hoursAgo(9),  items: [photo(1069)] },
        { user: 'rafa.dev',      createdAt: hoursAgo(12), items: [photo(0)] },
        { user: 'bia.pets',      createdAt: hoursAgo(15), items: [photo(237), photo(1025)] },
    ];

    function seedPosts() {
        const c = (user, text, h) => ({ user, text, createdAt: hoursAgo(h) });
        return [
            { id: 'p1', user: 'ana.viagens', location: 'Lago di Braies, Itália', image: photo(1015), likes: 1284, createdAt: hoursAgo(2),
              caption: 'Fim de tarde perfeito 🌅 #viagem #natureza',
              comments: [c('lucas.foto', 'Que lugar incrível! 😍', 1.5), c('pedro.trilhas', 'Preciso conhecer esse lugar', 1), c('julia.arte', 'Essas cores parecem pintura', 0.5)] },
            { id: 'p2', user: 'marina.chef', location: 'São Paulo, SP', image: photo(292), likes: 856, createdAt: hoursAgo(5),
              caption: 'Massa fresca feita em casa. Receita nos stories! 🍝 #receitas #cozinha',
              comments: [c('bia.pets', 'Me chama pro almoço!', 4)] },
            { id: 'p3', user: 'bia.pets', image: photo(237), likes: 3421, createdAt: hoursAgo(8),
              caption: 'Bom dia de quem já pediu passeio às 6h da manhã 🐶 #pets',
              comments: [c('ana.viagens', 'Que fofura!!', 7), c('cafe.do.ze', '🥹🥹', 6)] },
            { id: 'p4', user: 'pedro.trilhas', location: 'Chapada Diamantina, BA', image: photo(1018), likes: 642, createdAt: hoursAgo(20),
              caption: '6 horas de trilha e valeu cada passo. #trilha #aventura', comments: [] },
            { id: 'p5', user: 'cafe.do.ze', location: 'Teresina, PI', image: photo(1060), likes: 389, createdAt: hoursAgo(26),
              caption: 'O café de hoje já está passado ☕ Venha nos visitar! #café',
              comments: [c('rafa.dev', 'Melhor café da cidade', 25)] },
            { id: 'p6', user: 'julia.arte', image: photo(1069), likes: 1977, createdAt: hoursAgo(40),
              caption: 'Estudo de luz e cor. O que vocês acham? 🎨 #arte', comments: [] },
            { id: 'p7', user: 'rafa.dev', image: photo(0), likes: 512, createdAt: hoursAgo(55),
              caption: 'Sexta-feira, deploy em produção e café. O que pode dar errado? 💻 #programação',
              comments: [c('lucas.foto', 'Tudo 😂', 54)] },
            { id: 'p8', user: 'lucas.foto', image: photo(1043), likes: 2210, createdAt: hoursAgo(80),
              caption: 'Luz natural é tudo. 📷 #fotografia', comments: [] },
            { id: 'p9', user: 'ana.viagens', image: photo(1036), likes: 990, createdAt: hoursAgo(120),
              caption: 'Montanhas e silêncio. ❄️', comments: [] },
            { id: 'p10', user: 'pedro.trilhas', image: photo(1039), likes: 701, createdAt: hoursAgo(160),
              caption: 'Cachoeira escondida no meio da mata 💧', comments: [] },
        ].map((post) => ({ liked: false, saved: false, location: '', ...post }));
    }

    function seedNotifications() {
        return [
            { id: 'n1', type: 'follow',  user: 'julia.arte',  createdAt: hoursAgo(0.3), read: false },
            { id: 'n2', type: 'like',    user: 'ana.viagens', createdAt: hoursAgo(2),   read: false },
            { id: 'n3', type: 'comment', user: 'lucas.foto',  text: 'Que foto incrível!', createdAt: hoursAgo(6), read: false },
            { id: 'n4', type: 'follow',  user: 'cafe.do.ze',  createdAt: hoursAgo(30),  read: true },
        ];
    }

    /* =========================================================
       ESTADO E ARMAZENAMENTO
       ========================================================= */

    const STORAGE_KEY = 'igclone:v2';

    function defaultState() {
        return {
            version: 2,
            posts: seedPosts(),
            following: ['ana.viagens', 'lucas.foto', 'marina.chef'],
            seenStories: [],
            notifications: seedNotifications(),
        };
    }

    function loadState() {
        try {
            const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
            if (saved && saved.version === 2) return saved;
        } catch (error) { /* dados corrompidos: recomeça */ }
        return defaultState();
    }

    let storageAvailable = true;

    function saveState() {
        if (!storageAvailable) return true; // sem armazenamento: o app funciona só na memória
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
            return true;
        } catch (error) {
            if (error && error.name === 'QuotaExceededError') {
                showToast('Não foi possível salvar: o armazenamento do navegador está cheio.');
                return false;
            }
            storageAvailable = false; // navegador bloqueou o armazenamento (ex.: pré-visualização)
            return true;
        }
    }

    const state = loadState();
    const ui = { view: 'home', query: '', expanded: new Set() };

    const findPost = (id) => state.posts.find((post) => post.id === id);
    const isFollowing = (username) => state.following.includes(username);

    /* =========================================================
       ELEMENTOS
       ========================================================= */

    const el = {
        pageTitle: $('#pageTitle'),
        pageSubtitle: $('#pageSubtitle'),
        homeView: $('#homeView'),
        gridView: $('#gridView'),
        viewSearch: $('#viewSearch'),
        feed: $('#feed'),
        stories: $('#stories'),
        profileHeader: $('#profileHeader'),
        postGrid: $('#postGrid'),
        suggestionList: $('#suggestionList'),
        postTemplate: $('#postTemplate'),
        toast: $('#toast'),
        themeButton: $('#themeButton'),
        themeColor: $('#themeColor'),
        // criação
        createDialog: $('#createDialog'),
        postForm: $('#postForm'),
        uploadArea: $('#uploadArea'),
        imageInput: $('#imageInput'),
        imagePreview: $('#imagePreview'),
        selectImageLabel: $('#selectImageLabel'),
        captionInput: $('#captionInput'),
        locationInput: $('#locationInput'),
        characterCount: $('#characterCount'),
        publishButton: $('#publishButton'),
        // outros diálogos
        storyDialog: $('#storyDialog'),
        storyViewer: $('#storyViewer'),
        storyProgress: $('#storyProgress'),
        storyImage: $('#storyImage'),
        storyAvatar: $('#storyAvatar'),
        storyUser: $('#storyUser'),
        storyTime: $('#storyTime'),
        postDialog: $('#postDialog'),
        postDialogContent: $('#postDialogContent'),
        notificationsDialog: $('#notificationsDialog'),
        notificationList: $('#notificationList'),
        optionsDialog: $('#optionsDialog'),
    };

    /* =========================================================
       TOAST
       ========================================================= */

    let toastTimer;
    function showToast(message) {
        el.toast.textContent = message;
        el.toast.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => el.toast.classList.remove('show'), 2600);
    }

    /* =========================================================
       TEMA
       ========================================================= */

    function applyTheme(dark) {
        document.documentElement.classList.toggle('dark', dark);
        setIcon($('svg', el.themeButton), dark ? 'sun' : 'moon');
        el.themeButton.setAttribute('aria-label', dark ? 'Ativar modo claro' : 'Ativar modo escuro');
        el.themeColor.setAttribute('content', dark ? '#121212' : '#ffffff');
    }

    function toggleTheme() {
        const dark = !document.documentElement.classList.contains('dark');
        applyTheme(dark);
        try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch (error) { /* ignora */ }
    }

    // Segue o tema do sistema enquanto o usuário não escolher um manualmente
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (event) => {
        let saved = null;
        try { saved = localStorage.getItem('theme'); } catch (error) { /* ignora */ }
        if (!saved) applyTheme(event.matches);
    });

    /* =========================================================
       NAVEGAÇÃO (rotas pelo #hash, o botão "voltar" funciona)
       ========================================================= */

    const VIEWS = {
        home:    { title: 'Página inicial', subtitle: 'Compartilhe seus momentos.' },
        explore: { title: 'Explorar',       subtitle: 'Descubra publicações populares.' },
        saved:   { title: 'Salvos',         subtitle: 'Somente você pode ver o que salvou.' },
        profile: { title: 'Perfil',         subtitle: `@${ME.username}` },
    };

    /** Troca de página direto, sem depender do evento "hashchange"
     *  (que não funciona em algumas pré-visualizações e editores online). */
    function navigate(view) {
        ui.view = VIEWS[view] ? view : 'home';
        $$('dialog[open]').forEach((dialog) => dialog.close());
        renderView();
        window.scrollTo({ top: 0 });
        try {
            if (location.hash !== `#/${ui.view}`) history.pushState(null, '', `#/${ui.view}`);
        } catch (error) { /* ambiente sem histórico: a navegação continua funcionando */ }
    }

    function route() {
        let hash = '';
        try { hash = location.hash.replace(/^#\/?/, ''); } catch (error) { /* ignora */ }
        const postMatch = hash.match(/^p\/(.+)$/);
        ui.view = VIEWS[hash] ? hash : 'home';
        renderView();
        if (postMatch) openPostDialog(decodeURIComponent(postMatch[1]));
        else window.scrollTo({ top: 0 });
    }

    function renderView() {
        const { title, subtitle } = VIEWS[ui.view];
        el.pageTitle.textContent = title;
        el.pageSubtitle.textContent = subtitle;
        document.title = ui.view === 'home' ? 'Instagram - Clone' : `${title} • Instagram - Clone`;

        $$('.nav-item[data-view]').forEach((item) => {
            const active = item.dataset.view === ui.view;
            item.classList.toggle('active', active);
            if (active) item.setAttribute('aria-current', 'page');
            else item.removeAttribute('aria-current');
        });

        // Ícones preenchidos para a página ativa
        const savedIcon = $('.nav-item[data-view="saved"] svg');
        setIcon(savedIcon, ui.view === 'saved' ? 'bookmark-fill' : 'bookmark');

        const isHome = ui.view === 'home';
        el.homeView.hidden = !isHome;
        el.gridView.hidden = isHome;
        el.viewSearch.classList.toggle('visible', ui.view === 'explore');

        if (isHome) {
            renderStories();
            renderFeed();
        } else {
            renderGrid();
        }
    }

    /* =========================================================
       BUSCA
       ========================================================= */

    function matchesQuery(post) {
        if (!ui.query) return true;
        const q = ui.query.toLowerCase();
        const user = getUser(post.user);
        return [post.user, user.name, post.caption, post.location]
            .some((field) => field && field.toLowerCase().includes(q));
    }

    const handleSearch = debounce((value) => {
        ui.query = value.trim();
        $$('.js-search').forEach((input) => { if (input.value !== value) input.value = value; });
        if (ui.view === 'home') renderFeed();
        else renderGrid();
    }, 150);

    /* =========================================================
       STORIES
       ========================================================= */

    function orderedStories() {
        const seen = new Set(state.seenStories);
        return [...STORIES].sort((a, b) => seen.has(a.user) - seen.has(b.user));
    }

    function renderStories() {
        const seen = new Set(state.seenStories);

        const own = h('button', { class: 'story-item own', 'data-action': 'create', 'aria-label': 'Criar publicação' },
            h('span', { class: 'story-avatar' },
                h('img', { src: ME.avatar, alt: '', width: 66, height: 66 }),
                h('span', { class: 'story-plus', 'aria-hidden': 'true' }, '+')),
            h('span', { class: 'story-name' }, 'Seu story'));

        const items = orderedStories().map((story) => {
            const isSeen = seen.has(story.user);
            return h('button', {
                class: `story-item${isSeen ? ' seen' : ''}`,
                dataset: { story: story.user },
                'aria-label': `Story de ${story.user}${isSeen ? ' (visto)' : ''}`,
            },
                h('span', { class: 'story-avatar' }, h('img', { src: getUser(story.user).avatar, alt: '', width: 66, height: 66, loading: 'lazy' })),
                h('span', { class: 'story-name' }, story.user));
        });

        el.stories.replaceChildren(own, ...items);
    }

    const STORY_DURATION = 5000;
    const story = { queue: [], u: 0, i: 0, elapsed: 0, last: 0, paused: false, loading: false, raf: 0, token: 0, downAt: 0 };

    function openStory(username) {
        story.queue = orderedStories();
        story.u = Math.max(0, story.queue.findIndex((s) => s.user === username));
        story.i = 0;
        el.storyDialog.showModal();
        showStoryItem();
    }

    function showStoryItem() {
        const current = story.queue[story.u];
        const user = getUser(current.user);

        el.storyAvatar.src = user.avatar;
        el.storyUser.textContent = current.user;
        el.storyTime.textContent = timeAgo(current.createdAt);
        el.storyImage.alt = `Story de ${current.user}`;

        el.storyProgress.replaceChildren(...current.items.map((_, index) => {
            const fill = h('i');
            fill.style.transform = `scaleX(${index < story.i ? 1 : 0})`;
            return h('span', { class: 'bar' }, fill);
        }));

        if (!state.seenStories.includes(current.user)) {
            state.seenStories.push(current.user);
            saveState();
        }

        // Espera a imagem carregar antes de começar a contar o tempo
        story.elapsed = 0;
        story.loading = true;
        const token = ++story.token;
        el.storyImage.src = current.items[story.i];
        el.storyImage.decode().catch(() => {}).finally(() => {
            if (token !== story.token) return;
            story.loading = false;
            story.last = performance.now();
        });

        // Pré-carrega a próxima imagem
        const next = current.items[story.i + 1] || story.queue[story.u + 1]?.items[0];
        if (next) new Image().src = next;

        if (!story.raf) story.raf = requestAnimationFrame(storyTick);
    }

    function storyTick(now) {
        story.raf = requestAnimationFrame(storyTick);
        if (story.paused || story.loading) {
            story.last = now;
            return;
        }
        story.elapsed += Math.min(now - story.last, 100); // evita saltos ao trocar de aba
        story.last = now;

        const progress = Math.min(story.elapsed / STORY_DURATION, 1);
        const fill = el.storyProgress.children[story.i]?.firstChild;
        if (fill) fill.style.transform = `scaleX(${progress})`;
        if (progress >= 1) nextStory();
    }

    function nextStory() {
        const current = story.queue[story.u];
        if (story.i < current.items.length - 1) story.i++;
        else if (story.u < story.queue.length - 1) { story.u++; story.i = 0; }
        else return closeStory();
        showStoryItem();
    }

    function prevStory() {
        if (story.i > 0) story.i--;
        else if (story.u > 0) { story.u--; story.i = story.queue[story.u].items.length - 1; }
        showStoryItem();
    }

    function closeStory() {
        if (el.storyDialog.open) el.storyDialog.close();
    }

    el.storyDialog.addEventListener('close', () => {
        cancelAnimationFrame(story.raf);
        story.raf = 0;
        story.paused = false;
        if (ui.view === 'home') renderStories();
    });

    // Segurar o dedo/mouse pausa o story
    el.storyViewer.addEventListener('pointerdown', (event) => {
        if (event.target.closest('.story-close')) return;
        story.paused = true;
        story.downAt = performance.now();
    });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach((type) =>
        el.storyViewer.addEventListener(type, () => {
            if (story.paused && story.downAt) story.held = performance.now() - story.downAt > 250;
            story.paused = false;
            story.downAt = 0;
        }));

    el.storyDialog.addEventListener('keydown', (event) => {
        if (event.key === 'ArrowRight') nextStory();
        if (event.key === 'ArrowLeft') prevStory();
        if (event.key === ' ') { event.preventDefault(); story.paused = !story.paused; }
    });

    /** True se o último toque foi "segurar" (pausa), e não um toque para avançar. */
    function wasHold() {
        const held = story.held;
        story.held = false;
        return held;
    }

    /* =========================================================
       PUBLICAÇÕES (FEED)
       ========================================================= */

    function createPostCard(post) {
        const card = el.postTemplate.content.firstElementChild.cloneNode(true);
        card.dataset.id = post.id;
        fillPostCard(card, post);
        return card;
    }

    function fillPostCard(card, post) {
        const user = getUser(post.user);
        const totalLikes = post.likes + (post.liked ? 1 : 0);

        $('.post-avatar', card).src = user.avatar;
        $('.post-username', card).textContent = post.user;
        $('.post-meta', card).textContent = [post.location, timeAgo(post.createdAt)].filter(Boolean).join(' • ');

        const image = $('.post-image', card);
        if (image.getAttribute('src') !== post.image) image.src = post.image;
        image.alt = post.caption ? `Foto de ${post.user}: ${post.caption.slice(0, 120)}` : `Foto de ${post.user}`;

        const like = $('[data-post-action="like"]', card);
        like.classList.toggle('liked', post.liked);
        like.setAttribute('aria-pressed', post.liked);
        like.setAttribute('aria-label', post.liked ? 'Descurtir' : 'Curtir');
        setIcon($('svg', like), post.liked ? 'heart-fill' : 'heart');

        const save = $('[data-post-action="save"]', card);
        save.setAttribute('aria-pressed', post.saved);
        save.setAttribute('aria-label', post.saved ? 'Remover dos salvos' : 'Salvar');
        setIcon($('svg', save), post.saved ? 'bookmark-fill' : 'bookmark');

        $('.likes-count', card).textContent = totalLikes ? plural(totalLikes, 'curtida', 'curtidas') : 'Seja o primeiro a curtir';

        const caption = $('.post-caption', card);
        caption.hidden = !post.caption;
        caption.replaceChildren(h('strong', {}, post.user), richText(post.caption || ''));

        // Comentários: mostra os 2 mais recentes, ou todos se expandido
        const expanded = ui.expanded.has(post.id);
        const total = post.comments.length;
        const toggle = $('.view-comments', card);
        toggle.hidden = total <= 2;
        toggle.textContent = expanded ? 'Ocultar comentários' : `Ver todos os ${total} comentários`;
        toggle.setAttribute('aria-expanded', expanded);

        const visible = expanded ? post.comments : post.comments.slice(-2);
        $('.comment-list', card).replaceChildren(...visible.map((comment) =>
            h('li', { class: 'comment' },
                h('strong', {}, comment.user), richText(comment.text))));
    }

    function refreshPost(id) {
        const post = findPost(id);
        if (!post) return;
        $$(`.post-card[data-id="${CSS.escape(id)}"]`).forEach((card) => fillPostCard(card, post));
        if (ui.view !== 'home') renderGrid();
    }

    function emptyState(iconName, title, text, action) {
        return h('div', { class: 'empty-state' },
            icon(iconName), h('h2', {}, title), h('p', {}, text),
            action && h('button', { class: 'btn-primary', ...action.attrs }, action.label));
    }

    function renderFeed() {
        const posts = state.posts
            .filter(matchesQuery)
            .sort((a, b) => b.createdAt - a.createdAt);

        if (!posts.length) {
            el.feed.replaceChildren(ui.query
                ? emptyState('search', 'Nenhum resultado', `Nada encontrado para “${ui.query}”. Tente outro nome, legenda ou #hashtag.`)
                : emptyState('image', 'Seu feed está vazio', 'Compartilhe sua primeira foto para começar.',
                    { label: 'Criar publicação', attrs: { 'data-action': 'create' } }));
            return;
        }

        el.feed.replaceChildren(...posts.map(createPostCard));
    }

    /* =========================================================
       GRADE: EXPLORAR, SALVOS E PERFIL
       ========================================================= */

    function renderProfileHeader() {
        const myPosts = state.posts.filter((post) => post.user === ME.username).length;

        return [
            h('section', { class: 'profile-header' },
                h('img', { src: ME.avatar, alt: `Foto de perfil de ${ME.username}`, width: 130, height: 130 }),
                h('div', { class: 'profile-info' },
                    h('div', { class: 'profile-top' },
                        h('h2', {}, ME.username),
                        h('button', { class: 'btn-secondary', 'data-action': 'create' }, 'Nova publicação'),
                        h('button', { class: 'btn-secondary', 'data-action': 'theme' }, 'Alternar tema')),
                    h('div', { class: 'profile-stats' },
                        h('span', {}, h('strong', {}, numberFormat.format(myPosts)), myPosts === 1 ? ' publicação' : ' publicações'),
                        h('span', {}, h('strong', {}, numberFormat.format(ME.followers)), ' seguidores'),
                        h('span', {}, h('strong', {}, numberFormat.format(state.following.length)), ' seguindo')),
                    h('p', { class: 'profile-name' }, ME.name),
                    h('p', { class: 'profile-bio' }, ME.bio))),
            h('div', { class: 'profile-tabs' }, h('span', {}, icon('grid'), 'Publicações')),
        ];
    }

    function gridItem(post) {
        const total = post.likes + (post.liked ? 1 : 0);
        return h('button', { class: 'grid-item', dataset: { openPost: post.id }, 'aria-label': `Abrir publicação de ${post.user}` },
            h('img', { src: post.image, alt: '', loading: 'lazy', decoding: 'async' }),
            h('span', { class: 'grid-overlay', 'aria-hidden': 'true' },
                h('span', {}, icon('heart-fill'), numberFormat.format(total)),
                h('span', {}, icon('comment-fill'), numberFormat.format(post.comments.length))));
    }

    function renderGrid() {
        let posts;
        let empty;

        if (ui.view === 'profile') {
            el.profileHeader.replaceChildren(...renderProfileHeader());
            posts = state.posts.filter((p) => p.user === ME.username).sort((a, b) => b.createdAt - a.createdAt);
            empty = emptyState('image', 'Compartilhe fotos', 'Quando você compartilhar fotos, elas aparecerão no seu perfil.',
                { label: 'Compartilhar sua primeira foto', attrs: { 'data-action': 'create' } });
        } else if (ui.view === 'saved') {
            el.profileHeader.replaceChildren();
            posts = state.posts.filter((p) => p.saved);
            empty = emptyState('bookmark', 'Nada salvo ainda', 'Toque no ícone de salvar em qualquer publicação para guardá-la aqui.');
        } else {
            el.profileHeader.replaceChildren();
            posts = [...state.posts].sort((a, b) => (b.likes + b.comments.length * 10) - (a.likes + a.comments.length * 10));
            empty = emptyState('compass', 'Nada para explorar', 'Volte mais tarde para ver novas publicações.');
        }

        posts = posts.filter(matchesQuery);
        if (!posts.length && ui.query) {
            empty = emptyState('search', 'Nenhum resultado', `Nada encontrado para “${ui.query}”.`);
        }

        el.postGrid.replaceChildren(...(posts.length ? posts.map(gridItem) : [empty]));
    }

    function openPostDialog(id) {
        const post = findPost(id);
        if (!post) {
            showToast('Essa publicação não existe mais.');
            return;
        }
        el.postDialogContent.replaceChildren(createPostCard(post));
        if (!el.postDialog.open) el.postDialog.showModal();
    }

    el.postDialog.addEventListener('close', () => {
        el.postDialogContent.replaceChildren();
        try {
            if (/^#\/p\//.test(location.hash)) history.replaceState(null, '', `#/${ui.view}`);
        } catch (error) { /* ignora */ }
    });

    /* =========================================================
       AÇÕES DAS PUBLICAÇÕES
       ========================================================= */

    function animatePop(button) {
        button.classList.remove('pop');
        void button.offsetWidth; // reinicia a animação
        button.classList.add('pop');
    }

    function toggleLike(post, onlyLike = false) {
        if (onlyLike && post.liked) return;
        post.liked = !post.liked;
        saveState();
        refreshPost(post.id);
        if (post.liked) {
            $$(`.post-card[data-id="${CSS.escape(post.id)}"] .like-action`).forEach(animatePop);
        }
    }

    function toggleSave(post) {
        post.saved = !post.saved;
        saveState();
        refreshPost(post.id);
        showToast(post.saved ? 'Publicação salva.' : 'Removida dos salvos.');
    }

    function postLink(post) {
        return `${location.href.split('#')[0]}#/p/${encodeURIComponent(post.id)}`;
    }

    async function copyLink(post) {
        try {
            await navigator.clipboard.writeText(postLink(post));
            showToast('Link copiado!');
        } catch (error) {
            showToast('Não foi possível copiar o link.');
        }
    }

    async function sharePost(post) {
        if (navigator.share) {
            try {
                await navigator.share({ title: `Publicação de ${post.user}`, text: post.caption, url: postLink(post) });
            } catch (error) { /* usuário cancelou */ }
            return;
        }
        copyLink(post);
    }

    function deletePost(post) {
        if (!confirm('Excluir esta publicação? Essa ação não pode ser desfeita.')) return;
        state.posts = state.posts.filter((p) => p.id !== post.id);
        saveState();
        if (el.postDialog.open) el.postDialog.close();
        renderView();
        showToast('Publicação excluída.');
    }

    // Menu "..." de opções
    let optionsPost = null;

    function openOptions(post) {
        optionsPost = post;
        const mine = post.user === ME.username;
        const followBtn = $('[data-option="follow"]', el.optionsDialog);
        $('[data-option="delete"]', el.optionsDialog).hidden = !mine;
        followBtn.hidden = mine;
        followBtn.textContent = isFollowing(post.user) ? `Deixar de seguir ${post.user}` : `Seguir ${post.user}`;
        followBtn.classList.toggle('danger', isFollowing(post.user));
        el.optionsDialog.showModal();
    }

    el.optionsDialog.addEventListener('click', (event) => {
        const option = event.target.closest('[data-option]')?.dataset.option;
        if (!option && event.target !== el.optionsDialog) return;
        const post = optionsPost;
        el.optionsDialog.close();
        if (!post) return;
        if (option === 'delete') deletePost(post);
        if (option === 'follow') toggleFollow(post.user);
        if (option === 'copy') copyLink(post);
    });

    /* =========================================================
       CRIAR PUBLICAÇÃO
       ========================================================= */

    const MAX_FILE_SIZE = 15 * 1024 * 1024;
    let pendingImage = null;

    /** Reduz a imagem para no máximo 1080px, para caber no armazenamento do navegador. */
    function compressImage(file, maxSize = 1080, quality = 0.82) {
        return new Promise((resolve, reject) => {
            const url = URL.createObjectURL(file);
            const img = new Image();
            img.onload = () => {
                const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
                const canvas = document.createElement('canvas');
                canvas.width = Math.round(img.width * scale);
                canvas.height = Math.round(img.height * scale);
                canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
                URL.revokeObjectURL(url);
                resolve(canvas.toDataURL('image/jpeg', quality));
            };
            img.onerror = () => {
                URL.revokeObjectURL(url);
                reject(new Error('Imagem inválida'));
            };
            img.src = url;
        });
    }

    async function handleImageFile(file) {
        if (!file) return;
        if (!file.type.startsWith('image/')) return showToast('Escolha um arquivo de imagem.');
        if (file.size > MAX_FILE_SIZE) return showToast('A imagem deve ter no máximo 15 MB.');

        try {
            pendingImage = await compressImage(file);
            el.imagePreview.src = pendingImage;
            el.imagePreview.hidden = false;
            el.uploadArea.classList.add('has-image');
            el.selectImageLabel.textContent = 'Trocar imagem';
            updatePublishButton();
        } catch (error) {
            showToast('Não foi possível ler essa imagem.');
        }
    }

    function updatePublishButton() {
        el.publishButton.disabled = !pendingImage;
    }

    function updateCharacterCount() {
        const length = el.captionInput.value.length;
        el.characterCount.textContent = length;
        el.characterCount.parentElement.classList.toggle('near-limit', length > 450);
    }

    function resetCreateForm() {
        pendingImage = null;
        el.postForm.reset();
        el.imagePreview.hidden = true;
        el.imagePreview.removeAttribute('src');
        el.uploadArea.classList.remove('has-image', 'dragging');
        el.selectImageLabel.textContent = 'Selecionar imagem';
        updateCharacterCount();
        updatePublishButton();
    }

    function openCreate() {
        resetCreateForm();
        el.createDialog.showModal();
    }

    function hasDraft() {
        return Boolean(pendingImage || el.captionInput.value.trim() || el.locationInput.value.trim());
    }

    function closeCreate() {
        if (hasDraft() && !confirm('Descartar publicação? Se sair agora, suas alterações serão perdidas.')) return;
        el.createDialog.close();
    }

    el.imageInput.addEventListener('change', () => handleImageFile(el.imageInput.files[0]));
    el.captionInput.addEventListener('input', updateCharacterCount);

    // Arrastar e soltar
    ['dragenter', 'dragover'].forEach((type) => el.uploadArea.addEventListener(type, (event) => {
        event.preventDefault();
        el.uploadArea.classList.add('dragging');
    }));
    ['dragleave', 'drop'].forEach((type) => el.uploadArea.addEventListener(type, (event) => {
        event.preventDefault();
        el.uploadArea.classList.remove('dragging');
    }));
    el.uploadArea.addEventListener('drop', (event) => handleImageFile(event.dataTransfer.files[0]));

    // Colar imagem (Ctrl+V) com a janela aberta
    el.createDialog.addEventListener('paste', (event) => {
        const file = [...event.clipboardData.files].find((f) => f.type.startsWith('image/'));
        if (file) handleImageFile(file);
    });

    // Esc pede confirmação se houver rascunho
    el.createDialog.addEventListener('cancel', (event) => {
        event.preventDefault();
        closeCreate();
    });

    el.createDialog.addEventListener('close', resetCreateForm);

    el.postForm.addEventListener('submit', (event) => {
        event.preventDefault();
        if (!pendingImage) return showToast('Selecione uma imagem primeiro.');

        const post = {
            id: `p${Date.now().toString(36)}`,
            user: ME.username,
            image: pendingImage,
            caption: el.captionInput.value.trim(),
            location: el.locationInput.value.trim(),
            likes: 0,
            liked: false,
            saved: false,
            comments: [],
            createdAt: Date.now(),
        };

        state.posts.unshift(post);
        if (!saveState()) {
            state.posts.shift();
            return;
        }

        el.createDialog.close();
        navigate('home');
        showToast('Sua publicação foi compartilhada!');
        simulateEngagement(post.id);
    });

    /** Simula amigos curtindo a sua nova publicação. */
    function simulateEngagement(postId) {
        setTimeout(() => {
            const post = findPost(postId);
            if (!post) return;
            const fans = state.following.length ? state.following : Object.keys(USERS);
            const fan = fans[Math.floor(Math.random() * fans.length)];
            post.likes += 1 + Math.floor(Math.random() * 5);
            state.notifications.unshift({ id: `n${Date.now()}`, type: 'like', user: fan, createdAt: Date.now(), read: false });
            saveState();
            refreshPost(postId);
            updateBadges();
        }, 6000);
    }

    /* =========================================================
       SEGUIR / SUGESTÕES
       ========================================================= */

    const suggestionCandidates = Object.keys(USERS).filter((u) => !isFollowing(u)).slice(0, 5);

    function toggleFollow(username) {
        if (isFollowing(username)) {
            state.following = state.following.filter((u) => u !== username);
            showToast(`Você deixou de seguir ${username}.`);
        } else {
            state.following.push(username);
            showToast(`Agora você segue ${username}.`);
        }
        saveState();
        renderSuggestions();
        if (ui.view === 'profile') renderGrid();
        if (el.notificationsDialog.open) renderNotifications();
    }

    function renderSuggestions() {
        const reasons = ['Popular', 'Novo no Instagram', 'Sugestão para você'];
        el.suggestionList.replaceChildren(...suggestionCandidates.map((username, index) => {
            const user = getUser(username);
            const following = isFollowing(username);
            const mutual = state.following.find((u) => u !== username);
            return h('div', { class: 'suggestion-item' },
                h('img', { src: user.avatar, alt: '', width: 36, height: 36, loading: 'lazy' }),
                h('div', { class: 'suggestion-info' },
                    h('strong', {}, username),
                    h('small', {}, mutual && index % 2 === 0 ? `Seguido(a) por ${mutual}` : reasons[index % reasons.length])),
                h('button', {
                    class: `follow-button${following ? ' following' : ''}`,
                    dataset: { follow: username },
                    'aria-pressed': String(following),
                }, following ? 'Seguindo' : 'Seguir'));
        }));
    }

    /* =========================================================
       NOTIFICAÇÕES
       ========================================================= */

    function notificationText(n) {
        if (n.type === 'like') return ' curtiu sua publicação.';
        if (n.type === 'follow') return ' começou a seguir você.';
        if (n.type === 'comment') return ` comentou: ${n.text}`;
        return '';
    }

    function renderNotifications() {
        if (!state.notifications.length) {
            el.notificationList.replaceChildren(h('li', {}, emptyState('heart', 'Nenhuma notificação', 'Quando alguém interagir com você, aparecerá aqui.')));
            return;
        }

        el.notificationList.replaceChildren(...state.notifications.map((n) => {
            const following = isFollowing(n.user);
            return h('li', { class: `notification-item${n.read ? '' : ' unread'}` },
                h('img', { src: getUser(n.user).avatar, alt: '', width: 42, height: 42, loading: 'lazy' }),
                h('p', {},
                    h('strong', {}, n.user),
                    notificationText(n),
                    h('time', { datetime: new Date(n.createdAt).toISOString() }, timeAgo(n.createdAt))),
                n.type === 'follow' && h('button', {
                    class: `btn-primary${following ? ' following' : ''}`,
                    dataset: { follow: n.user },
                }, following ? 'Seguindo' : 'Seguir de volta'));
        }));
    }

    function updateBadges() {
        const unread = state.notifications.filter((n) => !n.read).length;
        $$('.badge').forEach((badge) => {
            badge.hidden = unread === 0;
            badge.textContent = unread > 9 ? '9+' : unread;
        });
        $$('[data-action="notifications"]').forEach((btn) =>
            btn.setAttribute('aria-label', unread ? `Notificações (${unread} novas)` : 'Notificações'));
    }

    function openNotifications() {
        renderNotifications();
        el.notificationsDialog.showModal();
        state.notifications.forEach((n) => { n.read = true; });
        saveState();
        updateBadges();
    }

    el.notificationsDialog.addEventListener('close', () => {
        $$('.notification-item.unread', el.notificationList).forEach((item) => item.classList.remove('unread'));
    });

    /* =========================================================
       EVENTOS GLOBAIS (delegação)
       ========================================================= */

    document.addEventListener('click', (event) => {
        const target = event.target;

        // Navegação entre páginas
        const viewButton = target.closest('[data-view]');
        if (viewButton) {
            event.preventDefault();
            navigate(viewButton.dataset.view);
            return;
        }

        // Abrir story
        const storyButton = target.closest('[data-story]');
        if (storyButton) {
            openStory(storyButton.dataset.story);
            return;
        }

        // Seguir
        const followButton = target.closest('[data-follow]');
        if (followButton) {
            toggleFollow(followButton.dataset.follow);
            return;
        }

        // Abrir publicação da grade
        const gridButton = target.closest('[data-open-post]');
        if (gridButton) {
            openPostDialog(gridButton.dataset.openPost);
            return;
        }

        // Ações de uma publicação
        const postButton = target.closest('[data-post-action]');
        if (postButton) {
            const card = postButton.closest('.post-card');
            const post = findPost(card.dataset.id);
            if (!post) return;
            switch (postButton.dataset.postAction) {
                case 'like': toggleLike(post); break;
                case 'save': toggleSave(post); break;
                case 'share': sharePost(post); break;
                case 'more': openOptions(post); break;
                case 'comment': $('.comment-form input', card).focus(); break;
                case 'toggle-comments':
                    if (ui.expanded.has(post.id)) ui.expanded.delete(post.id);
                    else ui.expanded.add(post.id);
                    refreshPost(post.id);
                    break;
            }
            return;
        }

        // Ações gerais
        const actionButton = target.closest('[data-action]');
        if (actionButton) {
            switch (actionButton.dataset.action) {
                case 'theme': toggleTheme(); break;
                case 'notifications': openNotifications(); break;
                case 'create': openCreate(); break;
                case 'close-create': closeCreate(); break;
                case 'close-story': closeStory(); break;
                case 'story-next': if (!wasHold()) nextStory(); break;
                case 'story-prev': if (!wasHold()) prevStory(); break;
                case 'play-stories': openStory(orderedStories()[0].user); break;
                case 'close-dialog': actionButton.closest('dialog')?.close(); break;
            }
            return;
        }

        // Clicar fora (no fundo escuro) fecha os diálogos
        if (target instanceof HTMLDialogElement) {
            if (target === el.createDialog) closeCreate();
            else target.close();
        }
    });

    // Toque duplo na foto = curtir
    let lastTap = { id: null, time: 0 };
    document.addEventListener('pointerup', (event) => {
        const media = event.target.closest('.post-image-container');
        if (!media || event.button > 0) return;
        const id = media.closest('.post-card').dataset.id;
        const now = performance.now();

        if (lastTap.id === id && now - lastTap.time < 320) {
            const post = findPost(id);
            if (post) toggleLike(post, true);
            const burst = $('.like-burst', media);
            burst.classList.remove('show');
            void burst.offsetWidth;
            burst.classList.add('show');
            lastTap = { id: null, time: 0 };
        } else {
            lastTap = { id, time: now };
        }
    });

    // Comentários
    document.addEventListener('input', (event) => {
        if (event.target.matches('.comment-form input')) {
            event.target.form.querySelector('button').disabled = !event.target.value.trim();
        }
        if (event.target.matches('.js-search')) handleSearch(event.target.value);
    });

    document.addEventListener('submit', (event) => {
        const form = event.target;
        if (!form.matches('.comment-form')) return;
        event.preventDefault();

        const input = $('input', form);
        const text = input.value.trim();
        const post = findPost(form.closest('.post-card').dataset.id);
        if (!text || !post) return;

        post.comments.push({ user: ME.username, text, createdAt: Date.now() });
        saveState();
        input.value = '';
        $('button', form).disabled = true;
        refreshPost(post.id);
    });

    // Atalhos de teclado
    document.addEventListener('keydown', (event) => {
        const typing = event.target.closest('input, textarea, [contenteditable]');
        if (event.key === '/' && !typing && !document.querySelector('dialog[open]')) {
            const search = $$('.js-search').find((input) => input.offsetParent !== null);
            if (search) {
                event.preventDefault();
                search.focus();
            }
        }
        if (event.key === 'Escape' && event.target.matches('.js-search')) {
            event.target.value = '';
            handleSearch('');
            event.target.blur();
        }
    });

    // Imagens que não carregaram não mostram o ícone quebrado
    // Fotos de perfil que não carregarem viram um avatar genérico (assim nenhum botão some)
    const AVATAR_FALLBACK = 'data:image/svg+xml,' + encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" fill="#c7c7c7"/>' +
        '<circle cx="20" cy="15" r="7" fill="#fff"/><path d="M6 38c1-8 7-12 14-12s13 4 14 12z" fill="#fff"/></svg>');

    document.addEventListener('error', (event) => {
        const img = event.target;
        if (img.tagName !== 'IMG') return;
        if (img.src.includes('pravatar.cc')) img.src = AVATAR_FALLBACK;
        else img.classList.add('img-error');
    }, true);

    window.addEventListener('popstate', route); // botões voltar/avançar do navegador

    /* =========================================================
       INICIALIZAÇÃO
       ========================================================= */

    // Tema inicial (também funciona se o site de avaliação não usar o <head> do HTML)
    let initialDark = document.documentElement.classList.contains('dark');
    try {
        const savedTheme = localStorage.getItem('theme');
        initialDark = savedTheme ? savedTheme === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
    } catch (error) { /* ignora */ }
    applyTheme(initialDark);
    renderSuggestions();
    updateBadges();
    route();

    // Atualiza os horários ("há 5 minutos") a cada minuto
    setInterval(() => {
        $$('.post-card').forEach((card) => {
            const post = findPost(card.dataset.id);
            if (post) $('.post-meta', card).textContent = [post.location, timeAgo(post.createdAt)].filter(Boolean).join(' • ');
        });
    }, 60000);
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', iniciarApp);
} else {
    iniciarApp();
}