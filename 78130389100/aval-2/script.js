function curtir(botao) {
  let numero = botao.querySelector("span");
  numero.innerText = parseInt(numero.innerText) + 1;
  botao.style.background = "#ff0055";
}

function filtrar(categoria) {
  document.querySelectorAll(".card").forEach(card => {
    if (categoria === "todos" || card.dataset.categoria === categoria) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
}

document.getElementById("busca").addEventListener("input", function() {
  let texto = this.value.toLowerCase();
  document.querySelectorAll(".card").forEach(card => {
    let titulo = card.querySelector("h2").innerText.toLowerCase();
    card.style.display = titulo.includes(texto) ? "block" : "none";
  });
});