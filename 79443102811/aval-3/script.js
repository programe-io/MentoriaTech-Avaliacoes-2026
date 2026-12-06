
function mostrarCuriosidade() {
    let curiosidades = [
            "Os primeiros computadores ocupavam salas inteiras!",
                    "Os notebooks facilitaram o transporte dos computadores.",
                            "Os smartphones também são computadores.",
                                    "A inteligência artificial é uma tecnologia presente nos computadores atuais."
                                        ];

                                            let numero = Math.floor(
                                                    Math.random() * curiosidades.length
                                                        );

                                                            document.getElementById("curiosidade").innerHTML =
                                                                    curiosidades[numero];
                                                                    }
                                                                    