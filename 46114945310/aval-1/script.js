
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

// Menu para celular
menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");

  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "×" : "☰";
});

// Fechar menu ao clicar em um link
mainNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

// Filtros dos artigos
const filters = document.querySelectorAll(".filter");
const cards = document.querySelectorAll(".article-card");
const searchInput = document.getElementById("searchInput");
const emptyState = document.getElementById("emptyState");

let activeFilter = "todos";

function updateArticles() {
  const query = searchInput.value
    .trim()
    .toLocaleLowerCase("pt-BR");

  let visibleCount = 0;

  cards.forEach(card => {
    const categoryMatches =
      activeFilter === "todos" ||
      card.dataset.category === activeFilter;

    const searchMatches =
      !query ||
      (card.dataset.search + " " + card.innerText)
        .toLocaleLowerCase("pt-BR")
        .includes(query);

    const visible = categoryMatches && searchMatches;

    card.hidden = !visible;

    if (visible) {
      visibleCount++;
    }
  });

  emptyState.hidden = visibleCount !== 0;
}

// Ativar filtros
filters.forEach(button => {
  button.addEventListener("click", () => {
    filters.forEach(item => {
      item.classList.remove("active");
    });

    button.classList.add("active");
    activeFilter = button.dataset.filter;

    updateArticles();
  });
});

// Pesquisa de artigos
searchInput.addEventListener("input", updateArticles);

// Copiar endereço do blog
document.getElementById("copyLink")
  .addEventListener("click", async () => {
    const feedback = document.getElementById("copyFeedback");

    try {
      await navigator.clipboard.writeText(window.location.href);
      feedback.textContent = "Endereço copiado! 💗";
    } catch {
      feedback.textContent =
        "Copie o endereço diretamente pela barra do navegador.";
    }
  });

// Atualizar ano automaticamente
document.getElementById("year").textContent =
  new Date().getFullYear();
