const STORAGE_KEY = "miniFeedNicollyPosts_v1";

const main = document.querySelector("main");
const secaoNovaPostagem = document.querySelector(".new-post");
const textareaPost = document.getElementById("novo-post-texto");
const btnPostar = document.getElementById("btn-postar");

// Postagens iniciais caso ainda não haja nada salvo no navegador
const postsIniciais = [
  {
    id: "post-1",
    autor: "Nicolly",
    avatar: "N",
    texto: "Hoje assisti um filme muito bom!",
    imagem: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=600",
    altImagem: "Sala de cinema com pessoas assistindo a um filme",
    legendaExtra: "Alguém já assistiu esse filme? Comentem aqui!",
    hobbies: [],
    curtidas: 0,
    curtido: false,
    comentarios: []
  },
  {
    id: "post-2",
    autor: "Nicolly",
    avatar: "N",
    texto: "Meus hobbies:",
    imagem: "",
    altImagem: "",
    legendaExtra: "",
    hobbies: ["Ouvir música", "Assistir séries", "Estudar programação"],
    curtidas: 0,
    curtido: false,
    comentarios: []
  }
];

function carregarPosts() {
  const salvo = localStorage.getItem(STORAGE_KEY);
  if (!salvo) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(postsIniciais));
    return [...postsIniciais];
  }

  try {
    return JSON.parse(salvo);
  } catch {
    return [...postsIniciais];
  }
}

function salvarPosts(posts) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
}

function criarElementoPost(post, posts) {
  const artigo = document.createElement("article");
  artigo.classList.add("post");
  artigo.dataset.id = post.id;

  const topo = document.createElement("div");
  topo.classList.add("post-top");

  const avatar = document.createElement("div");
  avatar.classList.add("avatar");
  avatar.textContent = post.avatar || "N";

  const cabecalhoTexto = document.createElement("div");
  const pAutor = document.createElement("p");
  const strongAutor = document.createElement("strong");
  strongAutor.textContent = post.autor;
  pAutor.appendChild(strongAutor);

  const pTexto = document.createElement("p");
  pTexto.textContent = post.texto;

  cabecalhoTexto.append(pAutor, pTexto);
  topo.append(avatar, cabecalhoTexto);
  artigo.appendChild(topo);

  if (post.imagem) {
    const img = document.createElement("img");
    img.src = post.imagem;
    img.alt = post.altImagem || "Imagem da postagem";
    artigo.appendChild(img);
  }

  if (post.legendaExtra) {
    const pExtra = document.createElement("p");
    pExtra.textContent = post.legendaExtra;
    artigo.appendChild(pExtra);
  }

  if (Array.isArray(post.hobbies) && post.hobbies.length > 0) {
    const ul = document.createElement("ul");
    post.hobbies.forEach((hobby) => {
      const li = document.createElement("li");
      li.textContent = hobby;
      ul.appendChild(li);
    });
    artigo.appendChild(ul);
  }

  const divBotoes = document.createElement("div");
  divBotoes.classList.add("botoes");

  const btnCurtir = document.createElement("button");
  btnCurtir.type = "button";
  btnCurtir.classList.add("btn-curtir");
  if (post.curtido) btnCurtir.classList.add("curtido");
  btnCurtir.innerHTML = `Curtir ❤️ (<span>${post.curtidas}</span>)`;

  const btnComentar = document.createElement("button");
  btnComentar.type = "button";
  btnComentar.classList.add("btn-comentar");
  btnComentar.innerHTML = `Comentar 💬 (<span>${post.comentarios.length}</span>)`;

  divBotoes.append(btnCurtir, btnComentar);
  artigo.appendChild(divBotoes);

  const areaComentarios = document.createElement("div");
  areaComentarios.classList.add("comentarios");

  post.comentarios.forEach((comentario) => {
    const pComentario = document.createElement("p");
    pComentario.textContent = `Comentário: ${comentario}`;
    areaComentarios.appendChild(pComentario);
  });

  artigo.appendChild(areaComentarios);

  // Evento de curtir
  btnCurtir.addEventListener("click", () => {
    post.curtido = !post.curtido;
    post.curtidas += post.curtido ? 1 : -1;
    btnCurtir.classList.toggle("curtido", post.curtido);
    btnCurtir.querySelector("span").textContent = post.curtidas;
    salvarPosts(posts);
  });

  // Evento de comentar
  btnComentar.addEventListener("click", () => {
    const textoComentario = prompt("Digite seu comentário:");
    if (textoComentario && textoComentario.trim() !== "") {
      const limpo = textoComentario.trim();
      post.comentarios.push(limpo);

      const pComentario = document.createElement("p");
      pComentario.textContent = `Comentário: ${limpo}`;
      areaComentarios.appendChild(pComentario);

      btnComentar.querySelector("span").textContent = post.comentarios.length;
      salvarPosts(posts);
    }
  });

  return artigo;
}

function renderizarFeed(posts) {
  // Remove postagens renderizadas anteriormente antes de redesenhar
  main.querySelectorAll("article.post, section.post").forEach((el) => el.remove());

  posts.forEach((post) => {
    const elemento = criarElementoPost(post, posts);
    main.appendChild(elemento);
  });
}

const estadoPosts = carregarPosts();
renderizarFeed(estadoPosts);

if (btnPostar && textareaPost) {
  btnPostar.addEventListener("click", () => {
    const conteudo = textareaPost.value.trim();
    if (!conteudo) {
      alert("Digite algo antes de publicar!");
      textareaPost.focus();
      return;
    }

    const novaPostagem = {
      id: `post-${Date.now()}`,
      autor: "Tuan",
      avatar: "N",
      texto: conteudo,
      imagem: "",
      altImagem: "",
      legendaExtra: "",
      hobbies: [],
      curtidas: 0,
      curtido: false,
      comentarios: []
    };

    estadoPosts.unshift(novaPostagem);
    salvarPosts(estadoPosts);
    renderizarFeed(estadoPosts);

    textareaPost.value = "";
    textareaPost.focus();
  });
}