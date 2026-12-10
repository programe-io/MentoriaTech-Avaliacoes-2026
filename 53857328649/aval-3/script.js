// Script interativo v3 — Portfólio da Nicolly (1º Ano - Desenvolvimento de Sistemas)

document.addEventListener("DOMContentLoaded", () => {
  const linksNavegacao = Array.from(document.querySelectorAll("nav a[href^='#']"));
  const secoes = Array.from(document.querySelectorAll("main section[id]"));
  const formContato = document.querySelector("#contato form");
  const cardsProjeto = document.querySelectorAll(".card-projeto");

  function marcarLinkAtivo(idSecao) {
    linksNavegacao.forEach((link) => {
      const corresponde = link.getAttribute("href") === `#${idSecao}`;
      link.classList.toggle("ativo", corresponde);
      if (corresponde) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  linksNavegacao.forEach((link) => {
    link.addEventListener("click", () => {
      const alvo = link.getAttribute("href").replace("#", "");
      if (alvo) {
        marcarLinkAtivo(alvo);
      }
    });
  });

  if ("IntersectionObserver" in window && secoes.length > 0) {
    const observador = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          if (entrada.isIntersecting && entrada.target.id) {
            marcarLinkAtivo(entrada.target.id);
          }
        });
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: 0.1 }
    );

    secoes.forEach((secao) => observador.observe(secao));
  }

  cardsProjeto.forEach((card) => {
    card.setAttribute("tabindex", "0");
    card.addEventListener("keydown", (evento) => {
      if (evento.key === "Enter") {
        card.classList.toggle("selecionado");
      }
    });
  });

  if (formContato) {
    const statusEnvio = document.createElement("p");
    statusEnvio.setAttribute("role", "status");
    statusEnvio.setAttribute("aria-live", "polite");
    statusEnvio.style.marginTop = "0.75rem";
    statusEnvio.style.fontWeight = "600";
    formContato.appendChild(statusEnvio);

    formContato.addEventListener("submit", (evento) => {
      evento.preventDefault();

      const nomeInput = document.getElementById("nome");
      const emailInput = document.getElementById("email");
      const mensagemInput = document.getElementById("mensagem");

      const nome = nomeInput ? nomeInput.value.trim() : "";
      const email = emailInput ? emailInput.value.trim() : "";
      const mensagem = mensagemInput ? mensagemInput.value.trim() : "";

      if (!nome || !email || !mensagem) {
        statusEnvio.textContent = "Preencha nome, e-mail e mensagem antes de enviar.";
        statusEnvio.style.color = "#b91c1c";
        return;
      }

      const historico = JSON.parse(localStorage.getItem("mensagensNicolly") || "[]");
      historico.push({
        nome,
        email,
        mensagem,
        data: new Date().toISOString()
      });
      localStorage.setItem("mensagensNicolly", JSON.stringify(historico));

      statusEnvio.textContent = `Mensagem salva localmente com sucesso, ${nome}! (Total: ${historico.length})`;
      statusEnvio.style.color = "#1d4ed8";
      formContato.reset();
    });
  }
});