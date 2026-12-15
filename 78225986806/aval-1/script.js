// Abre e fecha o menu de navegação em telas pequenas.
const botaoMenu = document.querySelector(".menu-toggle");
const linksMenu = document.querySelector(".menu-links");

if (botaoMenu && linksMenu) {
  botaoMenu.addEventListener("click", () => {
    const menuAberto = linksMenu.classList.toggle("aberto");
    botaoMenu.setAttribute("aria-expanded", String(menuAberto));
  });

  // Fecha o menu depois que um link for selecionado.
  linksMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      linksMenu.classList.remove("aberto");
      botaoMenu.setAttribute("aria-expanded", "false");
    });
  });
}

// Atualiza automaticamente o ano exibido no rodapé.
const campoAno = document.querySelector("#ano-atual");
if (campoAno) {
  campoAno.textContent = new Date().getFullYear();
}
