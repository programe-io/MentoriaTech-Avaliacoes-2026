const itensLista = document.querySelectorAll(".lista-pilares .item");

itensLista.forEach((item) => {
  item.addEventListener("click", () => {
      item.style.backgroundColor =
            item.style.backgroundColor === "rgb(204, 251, 241)" ? "#f1f5f9" : "#ccfbf1";
              });
              });