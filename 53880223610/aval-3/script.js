// Script interativo v4 — Mini Feed com filtro, curtidas, comentários e persistência em localStorage

const CHAVE_FEED = "miniFeedInterativo_v4";

const feedIniciais = [
  {
    id: "post-1",
    autor: "tuan",
    avatar: "t",
    texto: "Hoje assisti um filme muito bom! Alguém já assistiu esse filme? Comentem aqui!",
    imagem: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=600",
    altImagem: "Sala de cinema com pessoas assistindo a um filme",
    hobbies: [],
    curtidas: 0,
    curtido: false,
    comentarios: []
  },
  {
    id: "post-2",
    autor: "tuan",
    avatar: "t",
    texto: "Meus hobbies:",
    imagem: "",
    altImagem: "",
    hobbies: ["Ouvir música", "Assistir séries", "Estudar programação"],
    curtidas: 0,
    curtido: false,
    comentarios: []
  }
];

function obterFeedSalvo() {
  const bruto = localStorage.getItem(CHAVE_FEED);
  if (!bruto) {
    localStorage.setItem(CHAVE_FEED, JSON.stringify(feedIniciais));
    return structuredClone(feedIniciais);
  }
  try {
    const dados = JSON.parse(bruto);
    return Array.isArray(dados) ? dados : structuredClone(feedIniciais);
  } catch {
    return structuredClone(feedIniciais);
  }
}

function gravarFeed(posts) {
  localStorage.setItem(CHAVE_FEED, JSON.stringify(posts));
}

function construirPostagem(post, posts, aoAtualizar) {
  const artigo = document.createElement("article");
  artigo.classList.add("post");
  artigo.dataset.id = post.id;

  const cabecalho = document.createElement("div");
  cabecalho.classList.add("post-top");

  const avatar = document.createElement("div");
  avatar.classList.add("avatar");
  avatar.setAttribute("aria-hidden", "true");
  avatar.textContent = post.avatar || (post.autor ? post.autor[0].toUpperCase() : "N");

  const infoAutor = document.createElement("div");
  const pAutor = document.createElement("p");
  const strongAutor = document.createElement("strong");
  strongAutor.textContent = post.autor;
  pAutor.appendChild(strongAutor);

  const pTexto = document.createElement("p");
  pTexto.textContent = post.texto;

  infoAutor.append(pAutor, pTexto);
  cabecalho.append(avatar, infoAutor);
  artigo.appendChild(cabecalho);

  if (post.imagem) {
    const img = document.createElement("img");
    img.src = post.imagem;
    img.alt = post.altImagem || `Imagem postada por ${post.autor}`;
    artigo.appendChild(img);
  }

  if (Array.isArray(post.hobbies) && post.hobbies.length > 0) {
    const lista = document.createElement("ul");
    post.hobbies.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      lista.appendChild(li);
    });
    artigo.appendChild(lista);
  }

  const acoes = document.createElement("div");
  acoes.classList.add("botoes");

  const btnCurtir = document.createElement("button");
  btnCurtir.type = "button";
  btnCurtir.classList.add("btn-curtir");
  if (post.curtido) {
    btnCurtir.classList.add("curtido");
  }
  btnCurtir.setAttribute("aria-pressed", String(Boolean(post.curtido)));
  btnCurtir.innerHTML = `Curtir <span aria-hidden="true">❤️</span> (<span>${post.curtidas}</span>)`;

  const btnComentar = document.createElement("button");
  btnComentar.type = "button";
  btnComentar.classList.add("btn-comentar");
  btnComentar.innerHTML = `Comentar <span aria-hidden="true">💬</span> (<span>${post.comentarios.length}</span>)`;

  acoes.append(btnCurtir, btnComentar);
  artigo.appendChild(acoes);

  const caixaComentarios = document.createElement("div");
  caixaComentarios.classList.add("comentarios");

  post.comentarios.forEach((comentario) => {
    const pCom = document.createElement("p");
    pCom.textContent = `Comentário: ${comentario}`;
    caixaComentarios.appendChild(pCom);
  });

  artigo.appendChild(caixaComentarios);

  btnCurtir.addEventListener("click", () => {
    post.curtido = !post.curtido;
    post.curtidas = Math.max(0, post.curtidas + (post.curtido ? 1 : -1));
    gravarFeed(posts);
    aoAtualizar();
  });

  btnComentar.addEventListener("click", () => {
    const entrada = prompt("Digite seu comentário:");
    if (entrada && entrada.trim() !== "") {
      post.comentarios.push(entrada.trim());
      gravarFeed(posts);
      aoAtualizar();
    }
  });

  return artigo;
}

document.addEventListener("DOMContentLoaded", () => {
  const containerFeed = document.getElementById("feed");
  const textareaNovoPost = document.getElementById("texto-post") || document.getElementById("novo-post-texto");
  const btnPostar = document.getElementById("btn-postar");
  const formContato = document.querySelector("#contato form");

  if (!containerFeed) return;

  let posts = obterFeedSalvo();

  function desenharPosts() {
    containerFeed.querySelectorAll("article.post, section.post").forEach((el) => el.remove());

    if (posts.length === 0) {
      const vazio = document.createElement("p");
      vazio.textContent = "Nenhuma postagem publicada ainda.";
      containerFeed.appendChild(vazio);
      return;
    }

    posts.forEach((post) => {
      containerFeed.appendChild(construirPostagem(post, posts, desenharPosts));
    });
  }

  desenharPosts();

  if (btnPostar && textareaNovoPost) {
    btnPostar.addEventListener("click", () => {
      const conteudo = textareaNovoPost.value.trim();
      if (!conteudo) {
        alert("Escreva algo antes de publicar!");
        textareaNovoPost.focus();
        return;
      }

      const novaPostagem = {
        id: `post-${Date.now()}`,
        autor: "tuan",
        avatar: "t",
        texto: conteudo,
        imagem: "",
        altImagem: "",
        hobbies: [],
        curtidas: 0,
        curtido: false,
        comentarios: []
      };

      posts.unshift(novaPostagem);
      gravarFeed(posts);
      desenharPosts();

      textareaNovoPost.value = "";
      textareaNovoPost.focus();
    });
  }

  if (formContato) {
    const aviso = document.createElement("p");
    aviso.setAttribute("role", "status");
    aviso.style.marginTop = "0.5rem";
    aviso.style.fontWeight = "600";
    formContato.appendChild(aviso);

    formContato.addEventListener("submit", (evento) => {
      evento.preventDefault();
      const nome = document.getElementById("nome")?.value.trim() || "";
      const email = document.getElementById("email")?.value.trim() || "";
      const mensagem = document.getElementById("mensagem")?.value.trim() || "";

      if (!nome || !email || !mensagem) {
        aviso.textContent = "Preencha todos os campos do formulário.";
        aviso.style.color = "#be123c";
        return;
      }

      aviso.textContent = `Mensagem enviada por ${nome}!`;
      aviso.style.color = "#0f766e";
      formContato.reset();
    });
  }
});