
function favoritar(jogo) {
  alert(jogo + " foi adicionado aos favoritos!");
}

const pesquisa = document.getElementById("pesquisa");
const cards = document.querySelectorAll(".card");

pesquisa.addEventListener("input", function() {
  const termo = pesquisa.value.toLowerCase();

  cards.forEach(function(card) {
    const nome = card.querySelector("h3")
      .textContent.toLowerCase();

    const descricao = card.querySelector("p")
      .textContent.toLowerCase();

    if (nome.includes(termo) || descricao.includes(termo)) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
});
