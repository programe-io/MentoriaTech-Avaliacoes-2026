
<!DOCTYPE html>
<html lang="pt-br">
<head>
<meta charset="UTF-8">
<title>Minha Calculadora</title>
<style>
body {
  background: #151515;
  color: white;
  font-family: Arial;
  text-align: center;
  padding-top: 80px;
}

.calculadora {
  background: #292929;
  padding: 25px;
  border-radius: 15px;
  display: inline-block;
}

input {
  padding: 12px;
  width: 200px;
  margin: 8px;
  font-size: 18px;
}

button {
  padding: 12px 20px;
  margin: 5px;
  background: #00cc99;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 18px;
}
</style>
</head>
<body>

<div class="calculadora">
  <h1>Calculadora JS</h1>

  <input type="number" id="n1" placeholder="Primeiro número">
  <input type="number" id="n2" placeholder="Segundo número">

  <br>

  <button onclick="calcular('+')">+</button>
  <button onclick="calcular('-')">-</button>
  <button onclick="calcular('*')">×</button>
  <button onclick="calcular('/')">÷</button>

  <h2 id="resultado">Resultado: 0</h2>
</div>

<script>
function calcular(operacao) {
  let a = Number(document.getElementById("n1").value);
  let b = Number(document.getElementById("n2").value);
  let resultado;

  if (operacao === "+") resultado = a + b;
  if (operacao === "-") resultado = a - b;
  if (operacao === "*") resultado = a * b;
  if (operacao === "/") {
    resultado = b === 0 ? "Não é possível dividir por zero" : a / b;
  }

  document.getElementById("resultado").innerText =
    "Resultado: " + resultado;
}
</script>

</body>
</html>
