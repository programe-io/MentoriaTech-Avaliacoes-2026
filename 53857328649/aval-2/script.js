// Script para interatividade da página da Nicolly (1º Ano - Desenvolvimento de Sistemas)

document.addEventListener("DOMContentLoaded", () => {
  const formContato = document.querySelector("#contato form");
  const linksNavegacao = document.querySelectorAll("nav a[href^='#']");

  // Destaca visualmente o link ativo da navegação ao clicar
  linksNavegacao.forEach((link) => {
    link.addEventListener("click", () => {
      linksNavegacao.forEach((item) => item.classList.remove("ativo"));
      link.classList.add("ativo");
    });
  });

  // Validação e feedback simples no envio do formulário de contato
  if (formContato) {
    const feedback = document.createElement("p");
    feedback.setAttribute("role", "status");
    feedback.style.marginTop = "0.75rem";
    feedback.style.fontWeight = "600";
    formContato.appendChild(feedback);

    formContato.addEventListener("submit", (event) => {
      event.preventDefault();

      const nomeInput = document.getElementById("nome");
      const emailInput = document.getElementById("email");
      const mensagemInput = document.getElementById("mensagem");

      const nome = nomeInput ? nomeInput.value.trim() : "";
      const email = emailInput ? emailInput.value.trim() : "";
      const mensagem = mensagemInput ? mensagemInput.value.trim() : "";

      if (!nome || !email || !mensagem) {
        feedback.textContent = "Por favor, preencha todos os campos antes de enviar.";
        feedback.style.color = "#b91c1c";
        return;
      }

      feedback.textContent = `Obrigado, ${nome}! Sua mensagem foi registrada para os estudos da Nicolly.`;
      feedback.style.color = "#0f766e";
      formContato.reset();
    });
  }
});