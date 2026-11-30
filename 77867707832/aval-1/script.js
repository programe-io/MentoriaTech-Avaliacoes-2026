/* ==========================================================
   Caderno de Bordo — lógica do blog
   Rotas por hash: #inicio, #sobre, #escrever, #post-<slug>, #editar-<slug>
   ========================================================== */

(function () {
  "use strict";

  /* ---------- Armazenamento seguro (localStorage pode falhar) ---------- */
  const store = {
    get(key, fallback) {
      try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
      } catch (e) {
        return fallback;
      }
    },
    set(key, value) {
      try {
        localStorage.setItem(key, JSON.stringify(value));
        return true;
      } catch (e) {
        return false;
      }
    }
  };

  const KEYS = {
    posts: "cdb.posts",
    likes: "cdb.likes",
    comments: "cdb.comments",
    theme: "cdb.theme"
  };

  /* ---------- Posts iniciais ---------- */
  const SEED_POSTS = [
    {
      slug: "por-que-comecei-este-blog",
      title: "Por que comecei este blog",
      summary: "Escrever em público é uma forma de pensar melhor. Aqui vai o motivo deste caderno existir.",
      tags: ["pessoal", "escrita"],
      date: "2026-11-20",
      author: "Marina Costa",
      content: `Durante anos guardei anotações em cadernos, arquivos soltos e mensagens para mim mesma. Um dia percebi que quase nada daquilo voltava a ser lido.

Escrever em público muda isso. Quando sei que alguém pode ler, organizo melhor as ideias, corto o que sobra e termino o que começo.

## O que você vai encontrar aqui

- Notas sobre desenvolvimento web, sem jargão desnecessário
- Pequenos guias práticos que eu gostaria de ter lido antes
- Reflexões sobre produtividade, leitura e aprendizado

> Escrever é a forma mais barata de descobrir o que você realmente pensa.

Se algum texto te ajudar, deixe um comentário. Se discordar, melhor ainda.`
    },
    {
      slug: "html-semantico-na-pratica",
      title: "HTML semântico na prática",
      summary: "Trocar divs por tags com significado melhora acessibilidade, SEO e a sua própria leitura do código.",
      tags: ["html", "acessibilidade"],
      date: "2026-11-14",
      author: "Marina Costa",
      content: `É fácil construir uma página inteira só com \`div\` e \`span\`. Funciona, mas o navegador, os leitores de tela e os buscadores ficam sem pistas sobre o que cada parte significa.

## As tags que mais uso

- \`header\` e \`footer\` para cabeçalho e rodapé
- \`nav\` para blocos de navegação
- \`main\` para o conteúdo principal (apenas um por página)
- \`article\` para conteúdo independente, como um post
- \`section\` para agrupar partes com um título próprio

## Um exemplo rápido

\`\`\`
<article>
  <header>
    <h1>Título do post</h1>
    <time datetime="2026-11-14">14 de novembro</time>
  </header>
  <p>Primeiro parágrafo...</p>
</article>
\`\`\`

Repare que nenhuma dessas tags muda a aparência sozinha. O ganho está no **significado**: quem usa leitor de tela consegue pular direto para o conteúdo principal, e você mesmo entende a estrutura só de bater o olho.`
    },
    {
      slug: "css-grid-sem-medo",
      title: "CSS Grid sem medo",
      summary: "Três propriedades resolvem 80% dos layouts. O resto você aprende quando precisar.",
      tags: ["css", "layout"],
      date: "2026-11-07",
      author: "Marina Costa",
      content: `Grid parece intimidador porque tem muitas propriedades. Mas no dia a dia eu uso quase sempre as mesmas três.

## 1. display: grid

Transforma o elemento em um contêiner de grade. Sozinho não faz muita coisa visível.

## 2. grid-template-columns

Define as colunas. A combinação que mais uso é esta:

\`\`\`
.grade {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 24px;
}
\`\`\`

Com isso, os cartões se reorganizam sozinhos conforme a largura da tela. Sem media query.

## 3. gap

Espaçamento entre linhas e colunas. Esqueça margens negativas e hacks antigos.

> Comece simples. Grid é uma ferramenta que cresce com você.`
    },
    {
      slug: "javascript-eventos-delegados",
      title: "Delegação de eventos em JavaScript",
      summary: "Um único ouvinte no elemento pai pode substituir dezenas de ouvintes nos filhos.",
      tags: ["javascript"],
      date: "2026-10-30",
      author: "Marina Costa",
      content: `Imagine uma lista com cem itens, cada um com um botão de excluir. Adicionar um \`addEventListener\` em cada botão funciona, mas há um jeito mais elegante.

## A ideia

Eventos "sobem" pela árvore do DOM. Então você pode ouvir no elemento pai e descobrir quem foi clicado:

\`\`\`
lista.addEventListener("click", (evento) => {
  const botao = evento.target.closest("[data-excluir]");
  if (!botao) return;
  botao.closest("li").remove();
});
\`\`\`

## Vantagens

- Funciona para itens adicionados **depois** que o ouvinte foi criado
- Menos memória usada
- Código mais centralizado e fácil de manter

Este próprio blog usa delegação para os filtros de tags e os botões dos comentários.`
    },
    {
      slug: "rotina-de-leitura",
      title: "Uma rotina de leitura que funciona",
      summary: "Vinte páginas por dia somam mais de vinte livros por ano. O segredo é não depender de motivação.",
      tags: ["pessoal", "produtividade"],
      date: "2026-10-22",
      author: "Marina Costa",
      content: `Eu costumava ler em surtos: três livros numa semana, depois nada por meses. O que mudou foi trocar metas grandes por um hábito pequeno.

## As regras que sigo

1. Vinte páginas por dia, de preferência pela manhã
2. Sempre ter o próximo livro escolhido
3. Abandonar sem culpa o que não está funcionando

A terceira regra é a mais importante. Um livro chato pode travar a leitura por semanas.

> Não é sobre ler muito. É sobre não parar.

Anoto uma frase por capítulo em um caderno. No fim do ano, reler essas anotações é quase como reler todos os livros de novo.`
    },
    {
      slug: "modo-escuro-com-variaveis-css",
      title: "Modo escuro com variáveis CSS",
      summary: "Como este blog alterna entre tema claro e escuro trocando um único atributo.",
      tags: ["css", "javascript"],
      date: "2026-10-15",
      author: "Marina Costa",
      content: `O botão no canto superior direito alterna o tema deste blog. Por trás dele há uma técnica simples: **variáveis CSS**.

## Definindo as cores

\`\`\`
:root {
  --bg: #f7f3ec;
  --text: #1f1b16;
}

[data-theme="dark"] {
  --bg: #15130f;
  --text: #f1ebe1;
}

body {
  background: var(--bg);
  color: var(--text);
}
\`\`\`

## Trocando com JavaScript

\`\`\`
const html = document.documentElement;
const atual = html.dataset.theme === "dark" ? "light" : "dark";
html.dataset.theme = atual;
\`\`\`

O tema escolhido fica salvo no navegador, e na primeira visita o blog respeita a preferência do sistema com \`prefers-color-scheme\`.`
    }
  ];

  /* ---------- Utilitários ---------- */
  const $ = (sel, root = document) => root.querySelector(sel);
  const app = $("#app");

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function slugify(text) {
    return text
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 60) || "post";
  }

  const MONTHS = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];

  function formatDate(iso) {
    const [y, m, d] = iso.slice(0, 10).split("-").map(Number);
    return `${d} ${MONTHS[m - 1]} ${y}`;
  }

  function formatDateTime(ts) {
    const d = new Date(ts);
    const hh = String(d.getHours()).padStart(2, "0");
    const mm = String(d.getMinutes()).padStart(2, "0");
    return `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}, ${hh}:${mm}`;
  }

  function readingTime(text) {
    const words = text.trim().split(/\s+/).length;
    return Math.max(1, Math.round(words / 200));
  }

  function hash(str) {
    let h = 0;
    for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) | 0;
    return Math.abs(h);
  }

  const GRADIENTS = [
    ["#c2502b", "#e9a23b"],
    ["#2f6f62", "#7fb59a"],
    ["#3b4a8c", "#8a7fd1"],
    ["#8c3b5e", "#e17c8f"],
    ["#5b6b2e", "#c2b84f"],
    ["#1f5c8a", "#5fb3d9"]
  ];

  function coverHTML(post) {
    const [a, b] = GRADIENTS[hash(post.slug) % GRADIENTS.length];
    const initials = post.title
      .split(/\s+/)
      .filter((w) => w.length > 2)
      .slice(0, 2)
      .map((w) => w[0].toUpperCase())
      .join("") || post.title[0].toUpperCase();
    return `<div class="cover" style="background:linear-gradient(135deg, ${a}, ${b})" aria-hidden="true"><span>${escapeHTML(initials)}</span></div>`;
  }

  /* ---------- Mini Markdown (seguro: escapa HTML antes) ---------- */
  function inline(text) {
    return text
      .replace(/`([^`]+)`/g, "<code>$1</code>")
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
      .replace(/(^|[^*])\*([^*]+)\*/g, "$1<em>$2</em>");
  }

  function markdown(src) {
    const lines = escapeHTML(src).replace(/\r\n/g, "\n").split("\n");
    let html = "";
    let i = 0;

    while (i < lines.length) {
      const line = lines[i];

      if (line.trim().startsWith("```")) {
        const code = [];
        i++;
        while (i < lines.length && !lines[i].trim().startsWith("```")) code.push(lines[i++]);
        i++;
        html += `<pre><code>${code.join("\n")}</code></pre>`;
        continue;
      }

      if (/^##\s+/.test(line)) {
        html += `<h2>${inline(line.replace(/^##\s+/, ""))}</h2>`;
        i++;
        continue;
      }

      if (/^&gt;\s?/.test(line)) {
        const quote = [];
        while (i < lines.length && /^&gt;\s?/.test(lines[i])) quote.push(lines[i++].replace(/^&gt;\s?/, ""));
        html += `<blockquote>${inline(quote.join(" "))}</blockquote>`;
        continue;
      }

      if (/^[-*]\s+/.test(line)) {
        const items = [];
        while (i < lines.length && /^[-*]\s+/.test(lines[i])) items.push(lines[i++].replace(/^[-*]\s+/, ""));
        html += `<ul>${items.map((t) => `<li>${inline(t)}</li>`).join("")}</ul>`;
        continue;
      }

      if (/^\d+\.\s+/.test(line)) {
        const items = [];
        while (i < lines.length && /^\d+\.\s+/.test(lines[i])) items.push(lines[i++].replace(/^\d+\.\s+/, ""));
        html += `<ol>${items.map((t) => `<li>${inline(t)}</li>`).join("")}</ol>`;
        continue;
      }

      if (line.trim() === "") {
        i++;
        continue;
      }

      const para = [];
      while (
        i < lines.length &&
        lines[i].trim() !== "" &&
        !/^(##\s|&gt;|[-*]\s|\d+\.\s|```)/.test(lines[i].trim())
      ) {
        para.push(lines[i++]);
      }
      html += `<p>${inline(para.join(" "))}</p>`;
    }
    return html;
  }

  /* ---------- Dados ---------- */
  function localPosts() {
    return store.get(KEYS.posts, []);
  }

  function allPosts() {
    return [...localPosts().map((p) => ({ ...p, local: true })), ...SEED_POSTS]
      .sort((a, b) => b.date.localeCompare(a.date));
  }

  function findPost(slug) {
    return allPosts().find((p) => p.slug === slug);
  }

  function allTags() {
    const set = new Set();
    allPosts().forEach((p) => p.tags.forEach((t) => set.add(t)));
    return [...set].sort();
  }

  function getLikes() { return store.get(KEYS.likes, {}); }
  function getComments(slug) { return store.get(KEYS.comments, {})[slug] || []; }

  /* ---------- Estado da lista ---------- */
  const state = { query: "", tag: null };

  /* ---------- Toast ---------- */
  let toastTimer;
  function toast(msg) {
    const el = $("#toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2400);
  }

  /* ---------- Componentes ---------- */
  function metaHTML(post) {
    return `
      <div class="meta">
        <span>${formatDate(post.date)}</span>
        <span class="dot"></span>
        <span>${readingTime(post.content)} min de leitura</span>
        ${post.local ? `<span class="badge-local" title="Salvo só neste navegador">rascunho local</span>` : ""}
      </div>`;
  }

  function cardHTML(post) {
    return `
      <a class="card fade-in" href="#post-${post.slug}">
        ${coverHTML(post)}
        <div class="card-body">
          <div>${post.tags.map((t) => `<span class="tag-inline">${escapeHTML(t)}</span>`).join("")}</div>
          <h3>${escapeHTML(post.title)}</h3>
          <p>${escapeHTML(post.summary)}</p>
          ${metaHTML(post)}
        </div>
      </a>`;
  }

  /* ---------- Página inicial ---------- */
  function renderHome() {
    const posts = allPosts();
    const featured = posts[0];

    app.innerHTML = `
      <section class="hero fade-in">
        <div>
          <p class="eyebrow">Em destaque</p>
          <h1><a href="#post-${featured.slug}">${escapeHTML(featured.title)}</a></h1>
          <p class="summary">${escapeHTML(featured.summary)}</p>
          ${metaHTML(featured)}
          <p style="margin-top:22px"><a class="btn primary" href="#post-${featured.slug}">Ler artigo →</a></p>
        </div>
        ${coverHTML(featured)}
      </section>

      <div class="toolbar">
        <h2>Todos os artigos</h2>
        <label class="search">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
          <input id="search" type="search" placeholder="Buscar artigos..." aria-label="Buscar artigos" value="${escapeHTML(state.query)}" />
        </label>
      </div>

      <div class="tags" id="tags"></div>
      <div class="grid" id="grid"></div>
    `;

    renderTags();
    renderGrid();

    $("#search").addEventListener("input", (e) => {
      state.query = e.target.value;
      renderGrid();
    });
  }

  function renderTags() {
    const el = $("#tags");
    if (!el) return;
    const tags = allTags();
    el.innerHTML =
      `<button class="tag ${state.tag === null ? "active" : ""}" data-tag="">Todos</button>` +
      tags.map((t) => `<button class="tag ${state.tag === t ? "active" : ""}" data-tag="${escapeHTML(t)}">#${escapeHTML(t)}</button>`).join("");
  }

  function renderGrid() {
    const grid = $("#grid");
    if (!grid) return;
    const q = state.query.trim().toLowerCase();
    const posts = allPosts().filter((p) => {
      const matchesTag = !state.tag || p.tags.includes(state.tag);
      const haystack = (p.title + " " + p.summary + " " + p.content + " " + p.tags.join(" ")).toLowerCase();
      return matchesTag && (!q || haystack.includes(q));
    });

    grid.innerHTML = posts.length
      ? posts.map(cardHTML).join("")
      : `<div class="empty" style="grid-column:1/-1">Nenhum artigo encontrado. Tente outra busca ou tag.</div>`;
  }

  /* ---------- Página do post ---------- */
  function renderPost(slug) {
    const post = findPost(slug);
    if (!post) return renderNotFound();

    const posts = allPosts();
    const idx = posts.findIndex((p) => p.slug === slug);
    const newer = posts[idx - 1];
    const older = posts[idx + 1];
    const liked = !!getLikes()[slug];

    document.title = `${post.title} — Caderno de Bordo`;

    app.innerHTML = `
      <div class="progress" id="progress"></div>
      <article class="article fade-in">
        <a class="back" href="#inicio">← Voltar para o início</a>
        <div>${post.tags.map((t) => `<span class="tag-inline">${escapeHTML(t)}</span>`).join("")}</div>
        <h1>${escapeHTML(post.title)}</h1>
        <p class="lead">${escapeHTML(post.summary)}</p>
        <div class="meta">
          <strong style="color:var(--text)">${escapeHTML(post.author || "Anônimo")}</strong>
          <span class="dot"></span>
          <span>${formatDate(post.date)}</span>
          <span class="dot"></span>
          <span>${readingTime(post.content)} min de leitura</span>
          ${post.local ? `<span class="badge-local">rascunho local</span>` : ""}
        </div>
        ${coverHTML(post)}
        <div class="prose">${markdown(post.content)}</div>

        <div class="article-actions">
          <button class="btn ${liked ? "liked" : ""}" id="like-btn" type="button" aria-pressed="${liked}">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"/></svg>
            <span>${liked ? "Curtido" : "Curtir"}</span>
          </button>
          <button class="btn" id="copy-btn" type="button">Copiar link</button>
          ${post.local ? `
            <a class="btn" href="#editar-${post.slug}">Editar</a>
            <button class="btn danger" id="delete-btn" type="button">Excluir</button>` : ""}
        </div>

        <nav class="pager" aria-label="Outros artigos">
          ${newer ? `<a href="#post-${newer.slug}"><small>← Mais recente</small><strong>${escapeHTML(newer.title)}</strong></a>` : "<span></span>"}
          ${older ? `<a class="next" href="#post-${older.slug}"><small>Anterior →</small><strong>${escapeHTML(older.title)}</strong></a>` : ""}
        </nav>

        <section class="comments" aria-labelledby="comments-title">
          <h2 id="comments-title">Comentários <span class="muted" id="comment-count"></span></h2>
          <div id="comment-list"></div>
          <form class="form" id="comment-form" style="margin-top:24px" novalidate>
            <div class="field">
              <label for="c-name">Nome</label>
              <input id="c-name" maxlength="60" autocomplete="name" />
            </div>
            <div class="field">
              <label for="c-text">Comentário</label>
              <textarea id="c-text" maxlength="1000" placeholder="O que você achou?"></textarea>
            </div>
            <p class="error" id="c-error"></p>
            <div class="form-actions"><button class="btn primary" type="submit">Publicar comentário</button></div>
            <p class="muted" style="font-size:13px;margin:0">Os comentários ficam salvos apenas neste navegador.</p>
          </form>
        </section>
      </article>
    `;

    renderComments(slug);

    $("#like-btn").addEventListener("click", (e) => {
      const likes = getLikes();
      likes[slug] = !likes[slug];
      store.set(KEYS.likes, likes);
      const btn = e.currentTarget;
      btn.classList.toggle("liked", likes[slug]);
      btn.setAttribute("aria-pressed", String(likes[slug]));
      btn.querySelector("span").textContent = likes[slug] ? "Curtido" : "Curtir";
      if (likes[slug]) toast("Obrigado pela curtida!");
    });

    $("#copy-btn").addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(location.href);
        toast("Link copiado!");
      } catch (err) {
        toast("Não foi possível copiar o link.");
      }
    });

    const del = $("#delete-btn");
    if (del) {
      let armed = false;
      del.addEventListener("click", () => {
        if (!armed) {
          armed = true;
          del.textContent = "Clique de novo para confirmar";
          setTimeout(() => { armed = false; del.textContent = "Excluir"; }, 3000);
          return;
        }
        store.set(KEYS.posts, localPosts().filter((p) => p.slug !== slug));
        toast("Artigo excluído.");
        location.hash = "#inicio";
      });
    }

    $("#comment-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $("#c-name").value.trim();
      const text = $("#c-text").value.trim();
      if (!name || !text) {
        $("#c-error").textContent = "Preencha seu nome e o comentário.";
        return;
      }
      const all = store.get(KEYS.comments, {});
      all[slug] = [...(all[slug] || []), { id: Date.now(), name, text, ts: Date.now() }];
      if (!store.set(KEYS.comments, all)) {
        $("#c-error").textContent = "Não foi possível salvar o comentário neste navegador.";
        return;
      }
      $("#c-error").textContent = "";
      $("#c-text").value = "";
      renderComments(slug);
      toast("Comentário publicado.");
    });
  }

  const AVATAR_COLORS = ["#c2502b", "#2f6f62", "#3b4a8c", "#8c3b5e", "#5b6b2e", "#1f5c8a"];

  function renderComments(slug) {
    const list = $("#comment-list");
    const comments = getComments(slug);
    $("#comment-count").textContent = comments.length ? `(${comments.length})` : "";

    list.innerHTML = comments.length
      ? comments.map((c) => `
          <div class="comment">
            <div class="comment-head">
              <span class="avatar" style="background:${AVATAR_COLORS[hash(c.name) % AVATAR_COLORS.length]}">${escapeHTML(c.name[0].toUpperCase())}</span>
              <strong>${escapeHTML(c.name)}</strong>
              <time>${formatDateTime(c.ts)}</time>
              <button class="btn" style="margin-left:auto;padding:4px 10px;font-size:12px" data-remove="${c.id}" type="button" aria-label="Remover comentário">Remover</button>
            </div>
            <p>${escapeHTML(c.text)}</p>
          </div>`).join("")
      : `<p class="muted">Ainda não há comentários. Seja o primeiro!</p>`;
  }

  /* ---------- Escrever / editar ---------- */
  function renderEditor(editSlug) {
    const editing = editSlug ? localPosts().find((p) => p.slug === editSlug) : null;
    if (editSlug && !editing) return renderNotFound();

    document.title = (editing ? "Editar artigo" : "Escrever") + " — Caderno de Bordo";

    app.innerHTML = `
      <div class="page-head fade-in">
        <p class="eyebrow">${editing ? "Editar" : "Novo artigo"}</p>
        <h1>${editing ? "Editar artigo" : "Escreva algo novo"}</h1>
        <p>Use <code>## </code> para subtítulos, <code>- </code> para listas, <code>&gt; </code> para citações, <code>**negrito**</code> e <code>*itálico*</code>.</p>
      </div>

      <div class="narrow fade-in">
        <form class="form card-like" id="post-form" novalidate>
          <div class="field">
            <label for="f-title">Título</label>
            <input id="f-title" maxlength="120" value="${editing ? escapeHTML(editing.title) : ""}" />
          </div>
          <div class="field">
            <label for="f-summary">Resumo</label>
            <input id="f-summary" maxlength="200" value="${editing ? escapeHTML(editing.summary) : ""}" />
          </div>
          <div class="form-row">
            <div class="field">
              <label for="f-author">Autor</label>
              <input id="f-author" maxlength="60" value="${editing ? escapeHTML(editing.author) : ""}" />
            </div>
            <div class="field">
              <label for="f-tags">Tags</label>
              <input id="f-tags" placeholder="css, pessoal" value="${editing ? escapeHTML(editing.tags.join(", ")) : ""}" />
              <span class="hint">Separe por vírgulas</span>
            </div>
          </div>
          <div class="field">
            <label for="f-content">Conteúdo</label>
            <textarea id="f-content" class="tall">${editing ? escapeHTML(editing.content) : ""}</textarea>
          </div>
          <p class="error" id="f-error"></p>
          <div class="form-actions">
            <a class="btn" href="${editing ? "#post-" + editing.slug : "#inicio"}">Cancelar</a>
            <button class="btn primary" type="submit">${editing ? "Salvar alterações" : "Publicar"}</button>
          </div>
          <p class="muted" style="font-size:13px;margin:0">Os artigos que você escreve aqui ficam salvos apenas neste navegador.</p>
        </form>

        <div class="preview-box">
          <p class="eyebrow">Pré-visualização</p>
          <div class="prose" id="preview"><p class="muted">Comece a escrever para ver a prévia.</p></div>
        </div>
      </div>
    `;

    const content = $("#f-content");
    const preview = $("#preview");
    const updatePreview = () => {
      preview.innerHTML = content.value.trim()
        ? markdown(content.value)
        : `<p class="muted">Comece a escrever para ver a prévia.</p>`;
    };
    content.addEventListener("input", updatePreview);
    updatePreview();

    $("#post-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const title = $("#f-title").value.trim();
      const summary = $("#f-summary").value.trim();
      const author = $("#f-author").value.trim() || "Anônimo";
      const body = content.value.trim();
      const tags = $("#f-tags").value
        .split(",")
        .map((t) => t.trim().toLowerCase())
        .filter(Boolean)
        .slice(0, 5);

      if (!title || !body) {
        $("#f-error").textContent = "Título e conteúdo são obrigatórios.";
        return;
      }

      const plain = body
        .replace(/```[\s\S]*?```/g, " ")
        .replace(/^(##\s+|>\s?|[-*]\s+|\d+\.\s+)/gm, "")
        .replace(/[*`]/g, "")
        .replace(/\s+/g, " ")
        .trim();
      const autoSummary = plain.length > 140 ? plain.slice(0, 137).trim() + "…" : plain;

      const posts = localPosts();
      let slug;

      if (editing) {
        slug = editing.slug;
        const i = posts.findIndex((p) => p.slug === slug);
        posts[i] = { ...editing, title, summary: summary || autoSummary, author, tags: tags.length ? tags : ["geral"], content: body };
      } else {
        const base = slugify(title);
        slug = base;
        let n = 2;
        while (findPost(slug)) slug = `${base}-${n++}`;
        const today = new Date();
        const date = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
        posts.push({
          slug,
          title,
          summary: summary || autoSummary,
          author,
          tags: tags.length ? tags : ["geral"],
          date,
          content: body
        });
      }

      if (!store.set(KEYS.posts, posts)) {
        $("#f-error").textContent = "Não foi possível salvar neste navegador (armazenamento indisponível).";
        return;
      }

      toast(editing ? "Alterações salvas." : "Artigo publicado!");
      location.hash = `#post-${slug}`;
    });
  }

  /* ---------- Sobre ---------- */
  function renderAbout() {
    const posts = allPosts();
    const words = posts.reduce((sum, p) => sum + p.content.split(/\s+/).length, 0);

    document.title = "Sobre — Caderno de Bordo";

    app.innerHTML = `
      <div class="narrow fade-in">
        <div class="about-grid">
          <div class="about-photo" aria-hidden="true">M</div>
          <div>
            <p class="eyebrow">Sobre</p>
            <h1 style="font-family:var(--font-display);font-size:clamp(30px,4.5vw,44px);line-height:1.1;margin:0 0 16px">Olá, eu sou a Marina.</h1>
            <div class="prose">
              <p>Sou desenvolvedora web e escrevo aqui sobre o que aprendo no caminho: HTML, CSS, JavaScript e alguns desvios sobre leitura e rotina.</p>
              <p>Este blog foi feito sem frameworks, só com as três tecnologias básicas da web, para mostrar que dá para ir longe com pouco.</p>
            </div>
            <div class="stats">
              <div><strong>${posts.length}</strong><span>artigos</span></div>
              <div><strong>${allTags().length}</strong><span>tags</span></div>
              <div><strong>${words.toLocaleString("pt-BR")}</strong><span>palavras</span></div>
            </div>
            <a class="btn primary" href="#escrever">Escrever um artigo</a>
          </div>
        </div>
      </div>
    `;
  }

  function renderNotFound() {
    document.title = "Página não encontrada — Caderno de Bordo";
    app.innerHTML = `
      <div class="empty fade-in" style="max-width:520px;margin:40px auto">
        <h1 style="font-family:var(--font-display);margin:0 0 8px;color:var(--text)">Página não encontrada</h1>
        <p>O artigo que você procura não existe ou foi removido.</p>
        <a class="btn primary" href="#inicio">Voltar para o início</a>
      </div>`;
  }

  /* ---------- Roteador ---------- */
  function setActiveNav(name) {
    document.querySelectorAll("[data-nav]").forEach((a) => {
      a.classList.toggle("active", a.dataset.nav === name);
    });
  }

  function router() {
    const h = location.hash.replace(/^#/, "") || "inicio";
    document.title = "Caderno de Bordo — Blog";

    if (h.startsWith("post-")) {
      setActiveNav(null);
      renderPost(h.slice(5));
    } else if (h.startsWith("editar-")) {
      setActiveNav(null);
      renderEditor(h.slice(7));
    } else if (h === "escrever") {
      setActiveNav("escrever");
      renderEditor(null);
    } else if (h === "sobre") {
      setActiveNav("sobre");
      renderAbout();
    } else if (h === "inicio") {
      setActiveNav("inicio");
      renderHome();
    } else {
      setActiveNav(null);
      renderNotFound();
    }

    window.scrollTo(0, 0);
    app.focus({ preventScroll: true });
  }

  /* ---------- Delegação de eventos ---------- */
  app.addEventListener("click", (e) => {
    const tagBtn = e.target.closest("[data-tag]");
    if (tagBtn) {
      state.tag = tagBtn.dataset.tag || null;
      renderTags();
      renderGrid();
      return;
    }

    const removeBtn = e.target.closest("[data-remove]");
    if (removeBtn) {
      const slug = location.hash.replace(/^#post-/, "");
      const id = Number(removeBtn.dataset.remove);
      const all = store.get(KEYS.comments, {});
      all[slug] = (all[slug] || []).filter((c) => c.id !== id);
      store.set(KEYS.comments, all);
      renderComments(slug);
      toast("Comentário removido.");
    }
  });

  /* ---------- Barra de progresso de leitura ---------- */
  window.addEventListener("scroll", () => {
    const bar = $("#progress");
    if (!bar) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = max > 0 ? `${(window.scrollY / max) * 100}%` : "0";
  }, { passive: true });

  /* ---------- Tema ---------- */
  function initTheme() {
    let theme = store.get(KEYS.theme, null);
    if (!theme) {
      theme = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }
    document.documentElement.dataset.theme = theme;

    $("#theme-toggle").addEventListener("click", () => {
      const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = next;
      store.set(KEYS.theme, next);
    });
  }

  /* ---------- Início ---------- */
  $("#year").textContent = new Date().getFullYear();
  initTheme();
  window.addEventListener("hashchange", router);
  router();
})();