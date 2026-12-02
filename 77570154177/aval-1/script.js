
function sortearCasa() {
    const casas = [
            "🦁 Grifinória! Sua marca é a coragem!",
                    "🐍 Sonserina! Sua marca é a ambição!",
                            "🦅 Corvinal! Sua marca é a sabedoria!",
                                    "🦡 Lufa-Lufa! Sua marca é a lealdade!"
                                        ];

                                            const numero = Math.floor(Math.random() * casas.length);

                                                document.getElementById("resultado").innerText =
                                                        casas[numero];
                                                        }
                                                        