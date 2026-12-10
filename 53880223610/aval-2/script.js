// Script interativo — Página do Tuan (1º Ano - Desenvolvimento de Sistemas)

document.addEventListener("DOMContentLoaded", () => {
  const linksMenu = document.querySelectorAll("nav a[href^='#']");
  const formulario = document.querySelector("#contato form");
  const cartoesProjeto = document.querySelectorAll("#projetos article");

  // Realça o item de navegação selecionado ao clicar
  linksMenu.forEach((link) => {
    link.addEventListener("click", () => {
      linksMenu.forEach((item) => item.classList.remove("ativo"));
      link.classList.add("ativo");
    });
  });

  // Permite destacar cada cartão de projeto ao clicar ou pressionar Enter
  cartoesProjeto.forEach((cartao) => {
    cartao.setAttribute("tabindex", "0");

    const alternarDestaque = () => {
      cartao.classList.toggle("destacado");
    };

    cartao.addEventListener("click", alternarDestaque);
    cartao.addEventListener("keydown", (evento) => {
      if (evento.key === "Enter" || evento.key === " ") {
        evento.preventDefault();
        alternarDestaque();
      }
    });
  });

  // Valida e registra mensagens enviadas no formulário de contato
  if (formulario) {
    const avisoStatus = document.createElement("p");
    avisoStatus.setAttribute("role", "status");
    avisoStatus.setAttribute("aria-live", "polite");
    avisoStatus.style.marginTop = "0.75rem";
    avisoStatus.style.fontWeight = "600";
    formulario.appendChild(avisoStatus);

    formulario.addEventListener("submit", (evento) => {
      evento.preventDefault();

      const campoNome = document.getElementById("nome");
      const campoEmail = document.getElementById("email");
      const campoMensagem = document.getElementById("mensagem");

      const nome = campoNome ? campoNome.value.trim() : "";
      const email = campoEmail ? campoEmail.value.trim() : "";
      const mensagem = campoMensagem ? campoMensagem.value.trim() : "";

      if (!nome || !email || !mensagem) {
        avisoStatus.textContent = "Preencha nome, e-mail e mensagem antes de enviar.";
        avisoStatus.style.color = "#b91c1c";
        return;
      }

      const registros = JSON.parse(localStorage.getItem("mensagensTuan") || "[]");
      registros.push({
        nome,
        email,
        mensagem,
        enviadoEm: new Date().toISOString()
      });
      localStorage.setItem("mensagensTuan", JSON.stringify(registros));

      avisoStatus.textContent = `Mensagem registrada com sucesso, ${nome}! Total salvo: ${registros.length}.`;
      avisoStatus.style.color = "#0369a1";
      formulario.reset();
    });
  }
});