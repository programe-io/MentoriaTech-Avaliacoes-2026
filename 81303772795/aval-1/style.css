Achei! É o mesmo erro do outro, só mudou o texto.

No seu print tá aparecendo `h1>` e `h2>` no meio da tela porque a tag tá sem o `<` no começo e sem fechar no final.

Olha como fica o seu blog já juntinho e corrigido:
<!DOCTYPE html>
<html lang="pt-br">
<head>
  <meta charset="UTF-8">
  <title>meu blog tech</title>

  <style>
    body {
      margin: 0;
      font-family: Arial, sans-serif;
      text-align: center;
      background-color: white;
    }

    header {
      background-color: #1a3a5a; /* esse azul escuro do seu print */
      color: white;
      padding: 30px 20px;
    }

    h1 {
      margin: 0;
      font-size: 28px;
    }

    h2 {
      color: white;
      font-weight: normal;
      font-size: 20px;
    }

    p {
      color: #333;
      padding: 20px;
    }

    button {
      background-color: #1a3a5a;
      color: white;
      border: none;
      padding: 10px 20px;
      border-radius: 20px;
      cursor: pointer;
    }
  </style>
</head>
<body>

  <header>
    <h1>meu blog tech</h1>
    <h2>vou compartilhar conhecimentos sobre tecnologia e programação explorando o futuro através da tecnologia</h2>
  </header>

  <p>Bem-vindo ao meu blog! Aqui vou postar o que estou aprendendo.</p>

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
</html>
*O que eu corrigi pra você:*
- Antes estava: `meu blog tech` solto + `h1>` aparecendo
- Agora está: `<h1>meu blog tech</h1>` - a tag abraça o texto
- Antes: texto solto + `h2>` aparecendo
- Agora: `<h2>vou compartilhar...</h2>`

Copia esse e testa. Sumiu o `h1>` e o `h2>` aí?