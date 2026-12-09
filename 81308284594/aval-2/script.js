<body>

  <header>
    <h1>meu mine feed</h1>
  </header>

  <h2>um pouquinho de mim, dos meus momentos e de tudo que faz parte da minha historia</h2>

  <p>compartilhando pequenos momentos e criando memórias pelo caminho! sejam bem vindos!</p>

  <button id="btnCurtir">❤️ Curtir</button>
  <p id="contador">0 curtidas</p>

  <script>
    let curtidas = 0;
    let botao = document.getElementById("btnCurtir");
    let texto = document.getElementById("contador");

    botao.addEventListener("click", function() {
      curtidas++;
      texto.textContent = curtidas + " curtidas";
    });
  </script>

</body>
</html>Como juntou:HTML: é a estrutura, os textos e o botãoCSS: tá dentro do <style>, é o que deixa azul e bonitoJavaScript: tá dentro do <script>, é o que faz o botão de curtir contarTesta aí e me fala se o h1> sumiu e se o botão tá contando?