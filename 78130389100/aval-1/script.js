// Função de curtir
function curtir(botao) {
  let numero = botao.querySelector("span");
  let valor = parseInt(numero.innerText);
  numero.innerText = valor + 1;
  botao.style.background = "#ff0055";
}

// Função de filtrar por categoria
function filtrar(categoria) {
  let cards = document.querySelectorAll(".card");

  cards.forEach(card => {
    if (categoria === "todos" || card.dataset.categoria === categoria) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
}

// Função de pesquisa
document.getElementById("busca").addEventListener("input", function() {
  let texto = this.value.toLowerCase();
  let cards = document.querySelectorAll(".card");

  cards.forEach(card => {
    let titulo = card.querySelector("h2").innerText.toLowerCase();
    if (titulo.includes(texto)) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
});