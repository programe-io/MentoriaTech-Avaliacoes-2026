const perfis = {
  recruiter: {
    bio: "Estudante do programa de mentorias construindo páginas web responsivas, acessíveis e interativas com fundamentos sólidos de Internet, redes e desenvolvimento front-end.",
    skills: [
      "Estrutura semântica com HTML5",
      "Layout responsivo e moderno com CSS3",
      "Interatividade e manipulação do DOM com JavaScript",
      "Noções de HTTP, DNS, cliente-servidor e Git/GitHub"
    ]
  },
  technical: {
    bio: "Foco em marcação semântica, organização de estilos com Flexbox/Grid e variáveis CSS, além de eventos, estado de interface e comunicação cliente-servidor via HTTP.",
    skills: [
      "HTML5 semântico e acessibilidade (ARIA/labels)",
      "CSS Grid, Flexbox, estados (:hover, .active) e responsividade",
      "Eventos DOM (addEventListener), dataset e atualização dinâmica",
      "Fluxo de requisições, status HTTP (200, 404, 500) e deploy"
    ]
  }
};

const modeButtons = document.querySelectorAll(".mode-btn");
const bioText = document.getElementById("bio-text");
const skillsList = document.getElementById("skills-list");
const copyBtn = document.getElementById("copy-btn");
const copyStatus = document.getElementById("copy-status");

modeButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    modeButtons.forEach((item) => item.classList.remove("active"));
    btn.classList.add("active");

    const perfil = perfis[btn.dataset.mode];
    bioText.textContent = perfil.bio;
    skillsList.innerHTML = perfil.skills.map((item) => `<li>${item}</li>`).join("");
  });
});

copyBtn.addEventListener("click", async () => {
  const email = "contato@exemplo.dev";
  try {
    await navigator.clipboard.writeText(email);
    copyStatus.textContent = "Copiado para a área de transferência!";
  } catch {
    copyStatus.textContent = `E-mail: ${email}`;
  }
});