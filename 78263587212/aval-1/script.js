document.addEventListener("DOMContentLoaded", () => {
  const filterContainer = document.getElementById("category-filters");
  const buttons = document.querySelectorAll(".filter-btn");
  const posts = document.querySelectorAll(".post-card");
  const activeFilterBadge = document.getElementById("active-filter");
  const yearSpan = document.getElementById("year");

  // Atualiza o ano do rodapé se necessário
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // Filtra os posts ao clicar em uma categoria
  filterContainer?.addEventListener("click", (event) => {
    const button = event.target.closest(".filter-btn");
    if (!button) return;

    const selectedCategory = button.dataset.category;

    // Atualiza estado visual dos botões
    buttons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    // Atualiza o indicador da categoria ativa
    if (activeFilterBadge) {
      activeFilterBadge.textContent = `Categoria: ${selectedCategory}`;
    }

    // Exibe ou oculta os posts conforme a categoria
    posts.forEach((post) => {
      const postCategory = post.dataset.category;
      const shouldShow =
        selectedCategory === "Todas" || postCategory === selectedCategory;

      post.style.display = shouldShow ? "block" : "none";
    });
  });
});