<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <title>Dado JS</title>
  <style>
    body {
      font-family: sans-serif;
      text-align: center;
      padding-top: 80px;
      background: #111827;
      color: white;
    }
    #resultado {
      font-size: 72px;
      margin: 20px;
    }
    button {
      font-size: 18px;
      padding: 12px 24px;
      cursor: pointer;
    }
  </style>
</head>
<body>

  <h1>Jogar Dado</h1>
  <div id="resultado">🎲</div>
  <button onclick="jogar()">Sortear</button>

  <script>
    function jogar() {
      let numero = Math.floor(Math.random() * 6) + 1;
      document.getElementById("resultado").textContent = numero;
    }
  </script>

</body>
</html>


