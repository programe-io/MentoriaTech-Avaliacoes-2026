// FILTRO DE TRATAMENTOS
const botoesFiltro = document.querySelectorAll(".filtro");
const cards = document.querySelectorAll(".card");

botoesFiltro.forEach(botao => {
  botao.addEventListener("click", () => {
    botoesFiltro.forEach(b => b.classList.remove("ativo"));
    botao.classList.add("ativo");

    const filtro = botao.dataset.filtro;
    cards.forEach(card => {
      if (filtro === "todos" || card.dataset.categoria === filtro) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });
  });
});

// BOTÃO AGENDAR DOS CARDS
document.querySelectorAll(".buy").forEach(botao => {
  botao.addEventListener("click", () => {
    const nome = botao.dataset.nome;
    document.getElementById("tratamento").value = nome;
    document.getElementById("agendar").scrollIntoView({ behavior: "smooth" });
    alert(`Você escolheu: ${nome} 💖\nAgora finalize seu agendamento abaixo!`);
  });
});

// QUIZ DO TIPO DE PELE
function resultadoPele(tipo) {
  const resultado = document.getElementById("resultado-quiz");
  const dicas = {
    oleosa: "✨ Sua pele parece OLEOSA: use sabonete em gel, hidratante oil-free e protetor solar toque seco.",
    seca: "✨ Sua pele parece SECA: aposte em hidratante com ácido hialurônico e evite água muito quente.",
    mista: "✨ Sua pele parece MISTA: limpe bem a zona T e hidrate mais as bochechas.",
    sensivel: "✨ Sua pele parece SENSÍVEL: prefira produtos sem fragrância e faça teste antes de usar."
  };
  resultado.textContent = dicas[tipo];
}

// FORMULÁRIO DE AGENDAMENTO
document.getElementById("form-agendar").addEventListener("submit", (e) => {
  e.preventDefault();
  const nome = document.getElementById("nome").value;
  const tratamento = document.getElementById("tratamento").value;
  const data = document.getElementById("data").value;
  document.getElementById("msg-agendamento").textContent =
    `Obrigada, ${nome}! 💖 Seu agendamento para ${tratamento} no dia ${data} foi recebido. Entraremos em contato no seu WhatsApp!`;
  e.target.reset();
});