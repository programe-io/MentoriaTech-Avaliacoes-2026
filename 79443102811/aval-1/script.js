
function mostrarCuriosidade() {

    let curiosidades = [
            "A tecnologia transforma a maneira como aprendemos.",
                    "A Internet conecta pessoas do mundo inteiro.",
                            "Os smartphones são computadores portáteis.",
                                    "A inteligência artificial é uma das áreas da tecnologia."
                                        ];

                                            let numero = Math.floor(
                                                    Math.random() * curiosidades.length
                                                        );

                                                            document.getElementById("resultado").innerHTML =
                                                                    curiosidades[numero];
                                                                    }
                                                                    