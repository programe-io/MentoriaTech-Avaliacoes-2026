document.addEventListener("DOMContentLoaded", () => {
  const posts = Array.from(document.querySelectorAll(".post"));
  const categoryLinks = Array.from(document.querySelectorAll(".categories a"));
  const searchInput = document.getElementById("search-input");
  const postsContainer = document.getElementById("artigos");

  let activeCategory = "Todas";
  let searchQuery = "";

  // Cria uma mensagem de "nenhum resultado" caso os filtros não encontrem posts
  const emptyMessage = document.createElement("p");
  emptyMessage.id = "empty-results";
  emptyMessage.textContent = "Nenhum artigo encontrado para esse filtro ou busca.";
  emptyMessage.style.display = "none";
  emptyMessage.style.padding = "1.5rem";
  emptyMessage.style.background = "var(--surface, #fff)";
  emptyMessage.style.border = "1px solid var(--border, #e5e7eb)";
  emptyMessage.style.borderRadius = "12px";
  emptyMessage.style.color = "var(--muted, #6b7280)";
  if (postsContainer) {
    postsContainer.appendChild(emptyMessage);
  }

  function normalizeText(text) {
    return text
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim();
  }

  function getPostCategory(post) {
    const tagEl = post.querySelector(".tag");
    if (tagEl) {
      return tagEl.textContent.trim();
    }
    const metaText = post.querySelector(".post-meta")?.textContent || "";
    const parts = metaText.split("·");
    return parts.length > 1 ? parts[1].trim() : "";
  }

  function updateCategoryCounts() {
    categoryLinks.forEach((link) => {
      const rawLabel = link.dataset.category || link.textContent.replace(/\(\d+\)/, "").trim();
      link.dataset.category = rawLabel;

      const normalizedCategory = normalizeText(rawLabel);
      const count =
        normalizedCategory === "todas"
          ? posts.length
          : posts.filter((post) => normalizeText(getPostCategory(post)) === normalizedCategory).length;

      link.innerHTML = `<span>${rawLabel}</span><span>(${count})</span>`;
      link.classList.toggle(
        "active-filter",
        normalizeText(activeCategory) === normalizedCategory
      );
    });
  }

  function applyFilters() {
    const normalizedQuery = normalizeText(searchQuery);
    const normalizedCategory = normalizeText(activeCategory);
    let visibleCount = 0;

    posts.forEach((post) => {
      const postCategory = normalizeText(getPostCategory(post));
      const postContent = normalizeText(post.textContent || "");

      const matchesCategory =
        normalizedCategory === "todas" || postCategory === normalizedCategory;
      const matchesQuery =
        !normalizedQuery || postContent.includes(normalizedQuery);

      const shouldShow = matchesCategory && matchesQuery;
      post.style.display = shouldShow ? "" : "none";
      if (shouldShow) {
        visibleCount += 1;
      }
    });

    emptyMessage.style.display = visibleCount === 0 ? "block" : "none";
    updateCategoryCounts();
  }

  categoryLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      const clickedCategory =
        link.dataset.category || link.textContent.replace(/\(\d+\)/, "").trim();

      // Clicar na categoria já ativa volta para "Todas"
      activeCategory =
        normalizeText(activeCategory) === normalizeText(clickedCategory)
          ? "Todas"
          : clickedCategory;

      applyFilters();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", (event) => {
      searchQuery = event.target.value;
      applyFilters();
    });
  }

  updateCategoryCounts();
});