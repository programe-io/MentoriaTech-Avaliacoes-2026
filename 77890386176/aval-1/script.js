  <script>
    const botao = document.createElement("button");
    botao.textContent = "🌙 Modo Escuro";
    botao.style.marginTop = "12px";
    botao.style.padding = "8px 14px";
    botao.style.cursor = "pointer";
    document.querySelector("header").appendChild(botao);

    let escuro = false;
    botao.onclick = function () {
      escuro = !escuro;
      document.body.style.background = escuro ? "#0f172a" : "#f8fafc";
      document.body.style.color = escuro ? "#f1f5f9" : "#1e293b";
      document.querySelectorAll("article, aside").forEach(card => {
        card.style.background = escuro ? "#1e293b" : "#ffffff";
      });
      botao.textContent = escuro ? "☀️ Modo Claro" : "🌙 Modo Escuro";
    };
  </script>
