  <script>
    function curtir(botao) {
      const contador = botao.querySelector("span");
      let total = Number(contador.textContent);

      if (botao.textContent.includes("🤍")) {
        botao.innerHTML = `❤️ <span>${total + 1}</span> curtidas`;
      } else {
        botao.innerHTML = `🤍 <span>${total - 1}</span> curtidas`;
      }
    }

    function comentar(botao) {
      const caixa = botao.parentElement;
      const input = caixa.querySelector("input");
      if (input.value.trim() === "") return;

      const lista = caixa.previousElementSibling;
      const novoComentario = document.createElement("p");
      novoComentario.innerHTML = `<strong>@voce</strong> ${input.value}`;
      novoComentario.style.margin = "4px 0";

      lista.appendChild(novoComentario);
      input.value = "";
    }
  </script>
