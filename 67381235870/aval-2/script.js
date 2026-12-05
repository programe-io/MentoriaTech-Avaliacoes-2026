<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
    <title>Verificador de Idade para Votar</title>
    </head>
    <body>
      <h2>Verificar Situação Eleitoral</h2>
        <label for="idade">Digite sua idade:</label>
          <input type="number" id="idade" min="0" placeholder="Ex: 18">
            <button onclick="verificarVoto()">Verificar</button>
              <p id="resultado"></p>

                <script>
                    function verificarVoto() {
                          const idade = Number(document.getElementById('idade').value);
                                const resultado = document.getElementById('resultado');

                                      if (idade < 16) {
                                              resultado.textContent = "Não pode votar.";
                                                    } else if ((idade >= 16 && idade < 18) || idade >= 70) {
                                                            resultado.textContent = "Voto facultativo (opcional).";
                                                                  } else {
                                                                          resultado.textContent = "Voto obrigatório.";
                                                                                }
                                                                                    }
                                                                                      </script>
                                                                                      </body>
                                                                                      </html>
                                                                                      