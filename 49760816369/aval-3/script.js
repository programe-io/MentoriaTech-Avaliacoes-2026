const tecnologias = [
        "A Inteligência Artificial está transformando o mundo! 🤖",
            "A internet conecta pessoas de todo o planeta! 🌐",
                "Os computadores facilitam os estudos e o trabalho! 💻",
                    "A tecnologia está sempre evoluindo! 🚀"
                    ];

                    let contador = 0;

                    function mostrarTecnologia() {
                        document.getElementById("texto").innerText = tecnologias[contador];

                            contador++;

                                if (contador >= tecnologias.length) {
                                        contador = 0;
                                            }
                                            }
]