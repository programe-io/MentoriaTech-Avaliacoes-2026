// FILTRO DE ANIMAIS
const botoesFiltro = document.querySelectorAll(".filtro");
const cards = document.querySelectorAll(".card");

botoesFiltro.forEach(botao => {
  botao.addEventListener("click", () => {
    botoesFiltro.forEach(b => b.classList.remove("ativo"));
    botao.classList.add("ativo");
    const filtro = botao.dataset.filtro;
    cards.forEach(card => {
      card.style.display = (filtro === "todos" || card.dataset.categoria === filtro) ? "block" : "none";
    });
  });
});

// BOTÃO ADOTAR NOS CARDS
document.querySelectorAll(".buy").forEach(botao => {
  botao.addEventListener("click", () => {
    const nome = botao.dataset.nome;
    document.getElementById("pet").value = document.querySelector(`#pet option[value="${nome}"]`)?.value || document.getElementById("pet").options[0].value;
    // Seleciona o pet certo no formulário
    [...document.getElementById("pet").options].forEach(opt => {
      if (opt.text.includes(nome)) document.getElementById("pet").value = opt.value || opt.text;
    });
    document.getElementById("adotar").scrollIntoView({ behavior: "smooth" });
    alert(`Você escolheu adotar o(a) ${nome}! ❤️\nComplete o formulário abaixo.`);
  });
});

// CURIOSIDADES
function mostrarCuriosidade(animal) {
  const texto = document.getElementById("curiosidade-texto");
  const curiosidades = {
    cachorro: "🐶 Cachorros entendem até 250 palavras! E o rabo abanando pra direita significa que ele está feliz!",
    gato: "🐱 Gatos têm 32 músculos em cada orelha e conseguem ouvir sons que a gente nem imagina!",
    coelho: "🐰 Coelhos podem pular até 1 metro de altura e enxergam quase 360° sem virar a cabeça!",
    papagaio: "🦜 Papagaios não só imitam, eles aprendem o significado das palavras e podem formar frases!"
  };
  texto.textContent = curiosidades[animal];
  texto.scrollIntoView({ behavior: "smooth", block: "center" });
}

// QUIZ - QUAL PET COMBINA
function resultadoPet(tipo) {
  const resultado = document.getElementById("resultado-quiz");
  const respostas = {
    cachorro: "🐶 Seu pet ideal é um CACHORRO! Leal, brincalhão e seu melhor amigo pra passear e se divertir.",
    gato: "🐱 Seu pet ideal é um GATO! Independente, carinhoso e perfeito pra quem ama um sofá e um filminho.",
    coelho: "🐰 Seu pet ideal é um COELHO! Fofo, calmo e adora um carinho tranquilo.",
    papagaio: "🦜 Seu pet ideal é um PAPAGAIO! Falante, inteligente e vai animar sua casa todos os dias!"
  };
  resultado.textContent = respostas[tipo];
}

// FORMULÁRIO DE ADOÇÃO
document.getElementById("form-adotar").addEventListener("submit", (e) => {
  e.preventDefault();
  const nome = document.getElementById("nome").value;
  const pet = document.getElementById("pet").value;
  document.getElementById("msg-adocao").textContent =
    `Parabéns, ${nome}! 🎉 Seu pedido para adotar ${pet} foi enviado! Entraremos em contato no seu WhatsApp para combinar a adoção. ❤️`;
  e.target.reset();
});