function mostrarTexto(assunto) {

        let mensagem = "";

            if (assunto === "cultura") {
                    mensagem = "O flamenco é uma expressão artística " +
                                       "tradicional da Espanha que combina música, " +
                                                          "canto e dança.";
                                                              }

                                                                  else if (assunto === "gastronomia") {
                                                                          mensagem = "A paella é um prato tradicional " +
                                                                                             "originário da região de Valência, " +
                                                                                                                "preparado com arroz e diferentes ingredientes.";
                                                                                                                    }

                                                                                                                        else if (assunto === "turismo") {
                                                                                                                                mensagem = "A Sagrada Família, em Barcelona, " +
                                                                                                                                                   "é uma das construções mais famosas " +
                                                                                                                                                                      "e visitadas da Espanha.";
                                                                                                                                                                          }

                                                                                                                                                                              document.getElementById("texto-" + assunto).innerHTML =
                                                                                                                                                                                      mensagem;
                                                                                                                                                                                      }
}