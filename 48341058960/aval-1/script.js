const itens = document.querySelectorAll(".lista-interesses .item");

itens.forEach((item) => {
  item.addEventListener("click", () => {
      item.classList.toggle("destaque");
        });
        });