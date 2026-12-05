function verificarVoto() {
      const idade = Number(document.getElementById("idade").value);
        const resultado = document.getElementById("resultado");

          if (idade < 16) {
              resultado.textContent = "Não pode votar.";
                } else if ((idade >= 16 && idade < 18) || idade > 70) {
                    resultado.textContent = "Voto facultativo (opcional).";
                      } else {
                          resultado.textContent = "Voto obrigatório.";
                            }
                            }
                            
}