// Dicas saudáveis exibidas aleatoriamente

const dicas = [
    "Beba água ao longo do dia para manter seu corpo hidratado! 💧",

        "Pratique alguma atividade física. Movimentar o corpo faz bem! 🏃",

            "Inclua frutas e verduras na sua alimentação diária! 🍎",

                "Durma bem e respeite o tempo de descanso do seu corpo! 🌙",

                    "Reserve um momento do dia para relaxar e cuidar da mente! 🧠",

                        "Evite passar muito tempo sentado. Faça pequenas pausas! 🌿",

                            "Cuide de você e valorize sua saúde todos os dias! 💚"
                            ];

                            function novaDica() {
                                const texto = document.getElementById("textoDica");

                                    const indice = Math.floor(Math.random() * dicas.length);

                                        texto.textContent = dicas[indice];
                                        }