  <script>
    function verificar() {
      let senha = document.getElementById("campo").value;
      let msg = document.getElementById("mensagem");

      if (senha === "1234") {
        msg.textContent = "Acesso liberado!";
      } else {
        msg.textContent = "Senha incorreta.";
      }
    }
  </script>
