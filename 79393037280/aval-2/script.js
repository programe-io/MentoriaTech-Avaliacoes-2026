// Mini Feed: DOM, eventos, arrays e armazenamento local.
const KEY = "mini-feed-v2";
const feed = document.querySelector("#feed");
const form = document.querySelector("#composer");
const status = document.querySelector("#status");
const initial = [
  {id:"1", author:"Mariana", text:"Quem gosta de filmes do Homem-Aranha? 🍿", date:"Publicação de exemplo", image:"", liked:false, comments:[], own:false},
  {id:"2", author:"Lucas", text:"Hoje foi dia de praticar HTML, CSS e JavaScript! 💻", date:"Publicação de exemplo", image:"", liked:false, comments:[], own:false}
];
// Recupera os dados salvos no navegador.
let posts;
try {
  const saved = JSON.parse(localStorage.getItem(KEY));
  posts = Array.isArray(saved) ? saved : initial;
} catch { posts = initial; }
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(posts)); }
  catch { status.textContent = "Não foi possível salvar os dados neste navegador."; }
}
// textContent evita interpretar texto do usuário como código HTML.
function el(tag, className, text) {
  const node = document.createElement(tag);
  node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}
function button(text, action) {
  const b = el("button", "action-button", text);
  b.type = "button";
  b.addEventListener("click", action);
  return b;
}
function safeImage(value) {
  try { const u = new URL(value); return ["https:", "http:"].includes(u.protocol) ? u.href : ""; }
  catch { return ""; }
}
// Recria os cartões a partir do array de publicações.
function render() {
  feed.replaceChildren();
  if (!posts.length) feed.append(el("p", "card", "Nenhuma publicação ainda."));
  posts.forEach(post => {
    const card = el("article", "card post");
    const header = el("header", "post-header");
    const user = el("div", "user");
    const info = el("div", "user-info");
    info.append(el("strong", "", post.author), el("span", "", post.date));
    user.append(el("div", "avatar avatar-purple", post.author[0]), info);
    header.append(user);
    card.append(header, el("p", "post-text", post.text));
    const url = safeImage(post.image);
    if (url) {
      const img = el("img", "post-image");
      img.src = url; img.alt = "Imagem da publicação";
      img.addEventListener("error", () => img.replaceWith(el("p", "image-error", "Imagem indisponível.")));
      card.append(img);
    }
    const actions = el("div", "post-actions");
    const like = button(post.liked ? "♥ Curtido (1)" : "♡ Curtir (0)", () => {
      post.liked = !post.liked; save(); render();
    });
    like.setAttribute("aria-pressed", String(post.liked));
    const comments = el("section", "comments");
    comments.hidden = true;
    const toggle = button("Comentar (" + post.comments.length + ")", () => {
      comments.hidden = !comments.hidden;
      toggle.setAttribute("aria-expanded", String(!comments.hidden));
      if (!comments.hidden) input.focus();
    });
    toggle.setAttribute("aria-expanded", "false");
    actions.append(like, toggle);
    if (post.own) actions.append(button("Excluir", () => {
      if (confirm("Excluir esta publicação?")) {
        posts = posts.filter(p => p.id !== post.id); save(); render();
      }
    }));
    post.comments.forEach(c => comments.append(el("p", "comment", "Estudante: " + c)));
    const cf = el("form", "comment-form");
    const input = el("input", "");
    input.placeholder = "Escreva um comentário"; input.required = true; input.maxLength = 300;
    input.setAttribute("aria-label", "Comentário");
    const send = el("button", "button button-primary", "Enviar");
    cf.append(input, send);
    cf.addEventListener("submit", event => {
      event.preventDefault();
      const value = input.value.trim();
      if (!value) return;
      post.comments.push(value); save();
      comments.insertBefore(el("p", "comment", "Estudante: " + value), cf);
      toggle.textContent = "Comentar (" + post.comments.length + ")";
      input.value = "";
    });
    comments.append(cf); card.append(actions, comments); feed.append(card);
  });
}
// Cria uma publicação ao enviar o formulário.
form.addEventListener("submit", event => {
  event.preventDefault();
  const text = document.querySelector("#message").value.trim();
  const raw = document.querySelector("#photo").value.trim();
  if (!text) { status.textContent = "Digite uma mensagem."; return; }
  if (raw && !safeImage(raw)) { status.textContent = "Use uma URL HTTP ou HTTPS."; return; }
  posts.unshift({id: Date.now().toString() + Math.random(), author:"Estudante", text,
    date:new Date().toLocaleString("pt-BR"), image:safeImage(raw), liked:false, comments:[], own:true});
  form.reset(); status.textContent = "Publicação criada!"; save(); render();
});
render();
