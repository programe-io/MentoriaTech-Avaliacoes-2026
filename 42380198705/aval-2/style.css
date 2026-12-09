
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<title>Jogo Número Secreto</title>
<style>
body {
  font-family: Arial;
  text-align: center;
  background: #eaf2f8;
  padding: 50px;
}
h1 { color: #1565c0; }
input, button {
  padding: 12px;
  margin: 8px;
  border-radius: 8px;
}
button {
  background: #1565c0;
  color: white;
  border: none;
  cursor: pointer;
}
</style>
</head>
<body>

<h1>🎮 Número Secreto</h1>
<p>Descubra o número de 1 a 10!</p>

<input type="number" id="numero" min="1" max="10">
<button onclick="jogar()">Jogar</button>

<h2 id="resultado"></h2>
<p id="tentativas">Tentativas: 0</p>

<button onclick="reiniciar()">Novo jogo</button>

<script>
let secreto = Math.floor(Math.random()*10)+1;
let tentativas = 0;

function jogar() {
  let numero = Number(document.getElementById("numero").value);
  let resultado = document.getElementById("resultado");

  if(numero < 1 || numero > 10) {
    resultado.textContent = "Digite um número de 1 a 10!";
    return;
  }

  tentativas++;

  if(numero === secreto) {
    resultado.textContent = "🎉 Você acertou!";
  } else if(numero < secreto) {
    resultado.textContent = "Tente um número maior!";
  } else {
    resultado.textContent = "Tente um número menor!";
  }

  document.getElementById("tentativas").textContent =
    "Tentativas: " + tentativas;
}

function reiniciar() {
  secreto = Math.floor(Math.random()*10)+1;
  tentativas = 0;
  document.getElementById("resultado").textContent = "";
  document.getElementById("numero").value = "";
  document.getElementById("tentativas").textContent = "Tentativas: 0";
}
</script>

</body>
</html>
