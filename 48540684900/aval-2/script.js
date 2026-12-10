const CHAVE_STORAGE = "mini_feed_posts_v3";

const listaPosts = document.getElementById("lista-posts");
const campoBusca = document.getElementById("campo-busca");
const contadorPosts = document.getElementById("contador-posts");
const botaoPublicar = document.getElementById("btn-publicar");
const navInicio = document.getElementById("nav-inicio");
const navPerfil = document.getElementById("nav-perfil");
const secaoNovaPostagem = document.getElementById("secao-nova-postagem");
const secaoPerfil = document.getElementById("secao-perfil");

const postsPadrao = [
  {
    autor: "João Mendes",
    avatar: "J",
    tempo: "Há 5 minutos",
    texto: "Concluindo a entrega do curso: HTML semântico + CSS com Flexbox + JavaScript organizado deixam o projeto pronto.",
    imagem: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80",
    alt: "Pessoa trabalhando em um notebook em ambiente iluminado",
    curtidas: 0,
    comentarios: []
  },
  {
    autor: "Larissa Souza",
    avatar: "L",
    tempo: "Há 40 minutos",
    texto: "Dica da revisão: usar max-width e margin auto centraliza o feed sem quebrar em telas menores.",
    imagem: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=900&q=80",
    alt: "Monitor mostrando código de desenvolvimento web",
    curtidas: 0,
    comentarios: []
  }
];

function carregarPosts() {
  const salvo = localStorage.getItem(CHAVE_STORAGE);
  if (!salvo) return [...postsPadrao];
  try {
    const parsed = JSON.parse(salvo);
    return Array.isArray(parsed) && parsed.length ? parsed : [...postsPadrao];
  } catch {
    return [...postsPadrao];
  }
}

let estadoPosts = carregarPosts();

function salvarPosts() {
  localStorage.setItem(CHAVE_STORAGE, JSON.stringify(estadoPosts));
}

function atualizarContador(visiveis) {
  contadorPosts.textContent = `${visiveis} ${visiveis === 1 ? "post" : "posts"}`;
}

function renderizarPosts(filtro = "") {
  const termo = filtro.trim().toLowerCase();
  listaPosts.innerHTML = "";
  let visiveis = 0;

  estadoPosts.forEach((post, indice) => {
    const corresponde =
      !termo ||
      post.autor.toLowerCase().includes(termo) ||
      post.texto.toLowerCase().includes(termo);

    if (!corresponde) return;
    visiveis++;

    const article = document.createElement("article");
    article.className = "post";

    const header = document.createElement("div");
    header.className = "post-header";
    header.innerHTML = `
      <div class="avatar"></div>
      <div class="user-info">
        <strong></strong>
        <span></span>
      </div>
    `;
    header.querySelector(".avatar").textContent = post.avatar;
    header.querySelector("strong").textContent = post.autor;
    header.querySelector("span").textContent = post.tempo;

    const p = document.createElement("p");
    p.className = "post-text";
    p.textContent = post.texto;

    article.append(header, p);

    if (post.imagem) {
      const img = document.createElement("img");
      img.className = "post-image";
      img.src = post.imagem;
      img.alt = post.alt || "Imagem da postagem";
      article.appendChild(img);
    }

    const actions = document.createElement("div");
    actions.className = "post-actions";

    const btnCurtir = document.createElement("button");
    btnCurtir.type = "button";
    btnCurtir.textContent = post.curtidas > 0 ? `Curtir (${post.curtidas})` : "Curtir";
    if (post.curtidas > 0) btnCurtir.classList.add("curtido");

    btnCurtir.addEventListener("click", () => {
      estadoPosts[indice].curtidas += 1;
      salvarPosts();
      renderizarPosts(campoBusca.value);
    });

    const btnComentar = document.createElement("button");
    btnComentar.type = "button";
    btnComentar.textContent = "Comentar";

    btnComentar.addEventListener("click", () => {
      const comentario = prompt("Digite seu comentário:");
      if (!comentario || !comentario.trim()) return;
      estadoPosts[indice].comentarios.push(`Dev Final: ${comentario.trim()}`);
      salvarPosts();
      renderizarPosts(campoBusca.value);
    });

    actions.append(btnCurtir, btnComentar);
    article.appendChild(actions);

    post.comentarios.forEach((textoComentario) => {
      const item = document.createElement("p");
      item.className = "comentario-item";
      item.textContent = textoComentario;
      article.appendChild(item);
    });

    listaPosts.appendChild(article);
  });

  atualizarContador(visiveis);
}

botaoPublicar.addEventListener("click", () => {
  const texto = prompt("Escreva sua nova publicação:");
  if (!texto || !texto.trim()) return;

  estadoPosts.unshift({
    autor: "Dev Final",
    avatar: "D",
    tempo: "Agora mesmo",
    texto: texto.trim(),
    imagem: "",
    alt: "",
    curtidas: 0,
    comentarios: []
  });

  salvarPosts();
  renderizarPosts(campoBusca.value);
});

campoBusca.addEventListener("input", () => {
  renderizarPosts(campoBusca.value);
});

navInicio.addEventListener("click", (e) => {
  e.preventDefault();
  navInicio.classList.add("ativo");
  navPerfil.classList.remove("ativo");
  secaoPerfil.hidden = true;
  secaoNovaPostagem.hidden = false;
  listaPosts.hidden = false;
  document.querySelector(".toolbar").hidden = false;
});

navPerfil.addEventListener("click", (e) => {
  e.preventDefault();
  navPerfil.classList.add("ativo");
  navInicio.classList.remove("ativo");
  secaoPerfil.hidden = false;
  secaoNovaPostagem.hidden = true;
  listaPosts.hidden = true;
  document.querySelector(".toolbar").hidden = true;
});

renderizarPosts();
