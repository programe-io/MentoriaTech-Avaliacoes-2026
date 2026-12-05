<!DOCTYPE html>
<html>
<body>
  <h2>Contador: <span id="num">0</span></h2>
    <button onclick="alterar(-1)">➖ Diminuir</button>
      <button onclick="alterar(1)">➕ Aumentar</button>

        <script>
            let contador = 0;
                function alterar(valor) {
                      contador += valor;
                            document.getElementById('num').textContent = contador;
                                }
                                  </script>
                                  </body>
                                  </html>
                                  