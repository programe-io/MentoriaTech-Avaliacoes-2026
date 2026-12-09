const posts = [
  {
    id: 1,
    titulo: "Como estruturar páginas com HTML semântico",
    data: "09/12/2026",
    categoria: "HTML",
    resumo: "Tags como header, main, article e footer ajudam na acessibilidade e na leitura do código.",
    conteudo:
      "Usar elementos semânticos deixa o HTML mais claro para navegadores, leitores de tela e para quem mantém o projeto depois. Em vez de usar div para tudo, escolha a tag que representa o papel do bloco."
  },
  {
    id: 2,
    titulo: "Layouts responsivos com CSS Grid",
    data: "05/12/2026",
    categoria: "CSS",
    resumo: "Combine repeat, auto-fit e minmax para adaptar cartões a diferentes tamanhos de ecrã.",
    conteudo:
      "Com CSS Grid, uma única regra como grid-template-columns: repeat(auto-fit, minmax(270px, 1fr)) cria colunas flexíveis sem precisar de dezenas de media queries logo no início."
  },
  {
    id: 3,
    titulo: "Manipulação do DOM sem complicação",
    data: "01/12/2026",
    categoria: "JavaScript",
    resumo: "Filtre conteúdos em tempo real e abra janelas de leitura usando eventos nativos.",
    conteudo:
      "O JavaScript nativo resolve grande parte da interatividade de um blog estático: filtrar artigos enquanto o utilizador digita, alternar temas ou carregar dados de um ficheiro JSON."
  }
];

const containerPosts = document.getElementById("posts");
const campoBusca = document.getElementById("campo-busca");
const modalPost = document.getElementById("modal-post");
const conteudoModal = document.getElementById("conteudo-modal");
const fecharModal = document.getElementById("fechar-modal");

function renderizarPosts(lista) {
  if (lista.length === 0) {
    containerPosts.innerHTML = "<p>Nenhum artigo encontrado.</p>";
    return;
  }

  containerPosts.innerHTML = lista
    .map(
      (post) => `
      <article class="card-post">
        <div>
          <p class="meta-post">${post.categoria} • ${post.data}</p>
          <h2>${post.titulo}</h2>
          <p>${post.resumo}</p>
        </div>
        <button type="button" class="btn" data-id="${post.id}">Ler artigo</button>
      </article>
    `
    )
    .join("");
}

campoBusca.addEventListener("input", (evento) => {
  const termo = evento.target.value.trim().toLowerCase();
  const filtrados = posts.filter(
    (post) =>
      post.titulo.toLowerCase().includes(termo) ||
      post.categoria.toLowerCase().includes(termo) ||
      post.resumo.toLowerCase().includes(termo)
  );
  renderizarPosts(filtrados);
});

containerPosts.addEventListener("click", (evento) => {
  const botao = evento.target.closest("button[data-id]");
  if (!botao) return;

  const post = posts.find((item) => item.id === Number(botao.dataset.id));
  if (!post) return;

  conteudoModal.innerHTML = `
    <p class="meta-post">${post.categoria} • ${post.data}</p>
    <h2>${post.titulo}</h2>
    <p>${post.conteudo}</p>
  `;
  modalPost.showModal();
});

fecharModal.addEventListener("click", () => modalPost.close());

renderizarPosts(posts);
