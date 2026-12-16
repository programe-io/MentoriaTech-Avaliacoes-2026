  <script>
    function publicar() {
      const campo = document.getElementById("textoPost");
      if (campo.value.trim() === "") return;

      const novo = document.createElement("article");
      novo.className = "item";
      novo.innerHTML = `
        <strong>@voce</strong> <small>• agora mesmo</small>
        <p>${campo.value}</p>
        <button onclick="curtir(this)">👍 <span>0</span></button>
      `;

      document.getElementById("listaPosts").prepend(novo);
      campo.value = "";
    }

    function curtir(botao) {
      const contador = botao.querySelector("span");
      contador.textContent = Number(contador.textContent) + 1;
    }
  </script>
