
const temporadas = {

    1: "Elena conhece Stefan Salvatore e começa a descobrir os segredos de Mystic Falls.",

        2: "Uma nova ameaça sobrenatural aparece e o passado dos personagens ganha importância.",

            3: "Os vampiros originais entram em cena e revelam segredos antigos.",

                4: "Elena enfrenta uma transformação que muda completamente sua vida.",

                    5: "Novos mistérios e acontecimentos sobrenaturais desafiam os personagens.",

                        6: "Os amigos enfrentam perdas, mudanças e decisões difíceis.",

                            7: "Damon e Stefan precisam enfrentar novos perigos em Mystic Falls.",

                                8: "A última temporada encerra histórias e destinos dos personagens."
                                };

                                function mostrarTemporada(numero) {

                                    const resultado = document.getElementById("resultado");

                                        resultado.innerHTML = `
                                                <h3>Temporada ${numero}</h3>
                                                        <p>${temporadas[numero]}</p>
                                                            `;

                                                            }
                                                            