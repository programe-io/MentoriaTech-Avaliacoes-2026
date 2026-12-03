const cards = document.querySelectorAll(".post-card");
const botoesFiltro = document.querySelectorAll("[data-filtro]");
const contadorPosts = document.getElementById("contador-posts");
const tituloSecao = document.getElementById("titulo-secao");

function filtrarPosts(categoria) {
  let visiveis = 0;

  cards.forEach((card) => {
    const categoriaCard = card.dataset.categoria;
    const corresponde = categoria === "todos" || categoriaCard === categoria;

    card.classList.toggle("oculto", !corresponde);
    if (corresponde) visiveis += 1;
  });

  tituloSecao.textContent =
    categoria === "todos" ? "Últimos artigos" : `Categoria: ${categoria}`;
  contadorPosts.textContent = `${visiveis} ${visiveis === 1 ? "artigo" : "artigos"}`;

  botoesFiltro.forEach((btn) => {
    btn.classList.toggle("ativo", btn.dataset.filtro === categoria);
  });
}

botoesFiltro.forEach((botao) => {
  botao.addEventListener("click", () => {
    filtrarPosts(botao.dataset.filtro);
  });
});

// Modal de leitura rápida
const modal = document.getElementById("modal-post");
const fecharModalBtn = document.getElementById("fechar-modal");
const modalCategoria = document.getElementById("modal-categoria");
const modalTitulo = document.getElementById("modal-titulo");
const modalData = document.getElementById("modal-data");
const modalTexto = document.getElementById("modal-texto");

document.querySelectorAll(".btn-ler").forEach((botao) => {
  botao.addEventListener("click", () => {
    modalCategoria.textContent = botao.dataset.categoria;
    modalTitulo.textContent = botao.dataset.titulo;
    modalData.textContent = `Publicado em ${botao.dataset.data}`;
    modalTexto.textContent = botao.dataset.conteudo;

    modal.classList.add("aberto");
    modal.setAttribute("aria-hidden", "false");
  });
});

function fecharModal() {
  modal.classList.remove("aberto");
  modal.setAttribute("aria-hidden", "true");
}

fecharModalBtn.addEventListener("click", fecharModal);

modal.addEventListener("click", (evento) => {
  if (evento.target === modal) {
    fecharModal();
  }
});

document.addEventListener("keydown", (evento) => {
  if (evento.key === "Escape" && modal.classList.contains("aberto")) {
    fecharModal();
  }
});