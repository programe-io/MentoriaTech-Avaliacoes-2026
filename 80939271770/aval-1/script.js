function calcularMedia() {
      const notas = ["n1", "n2", "n3"]
          .map((id) => parseFloat(document.getElementById(id).value))
              .filter((n) => !isNaN(n));

                const resultado = document.getElementById("resultado");
                  if (!notas.length) {
                      resultado.textContent = "Digite ao menos uma nota válida.";
                          return;
                            }

                              const media = notas.reduce((acc, n) => acc + n, 0) / notas.length;
                                const situacao = media >= 7 ? "Aprovado" : media >= 5 ? "Recuperação" : "Reprovado";
                                  resultado.textContent = `Média: ${media.toFixed(1)} — ${situacao}`;
                                  }
                                  
}