
function descobrirAlbum(opcao) {

    const resultados = [
            {
                        album: "🌹 Born to Die",
                                    descricao: "Você é romântica, nostálgica e acredita na beleza das pequenas coisas."
                                            },
                                                    {
                                                                album: "🌙 Ultraviolence",
                                                                            descricao: "Você tem uma personalidade intensa, misteriosa e cheia de profundidade."
                                                                                    },
                                                                                            {
                                                                                                        album: "🦋 Lust for Life",
                                                                                                                    descricao: "Você é sonhadora, livre e gosta de enxergar beleza no mundo."
                                                                                                                            },
                                                                                                                                    {
                                                                                                                                                album: "🌊 Blue Banisters",
                                                                                                                                                            descricao: "Você é sensível, reflexiva e valoriza suas memórias e sentimentos."
                                                                                                                                                                    }
                                                                                                                                                                        ];

                                                                                                                                                                            const escolhido = resultados[opcao];

                                                                                                                                                                                document.getElementById("resultado").innerHTML =
                                                                                                                                                                                        "<strong>" + escolhido.album + "</strong><br>" +
                                                                                                                                                                                                escolhido.descricao;
                                                                                                                                                                                                }
                                                                                                                                                                                                