
const tarotCards = [
    {
            name: "O Louco",
                    number: "0",
                            symbol: "☼",
                                    meaning: "Representa novos começos, liberdade, espontaneidade e a coragem de explorar caminhos desconhecidos."
                                        },
                                            {
                                                    name: "A Sacerdotisa",
                                                            number: "II",
                                                                    symbol: "☾",
                                                                            meaning: "Representa intuição, silêncio, conhecimento interior e aquilo que ainda precisa ser compreendido."
                                                                                },
                                                                                    {
                                                                                            name: "A Estrela",
                                                                                                    number: "XVII",
                                                                                                            symbol: "✧",
                                                                                                                    meaning: "Representa esperança, inspiração, renovação e a possibilidade de encontrar serenidade depois de momentos difíceis."
                                                                                                                        }
                                                                                                                        ];

                                                                                                                        const buttons = document.querySelectorAll(".draw-card");
                                                                                                                        const result = document.getElementById("result");

                                                                                                                        buttons.forEach(function(button) {

                                                                                                                            button.addEventListener("click", function() {

                                                                                                                                    const index = Number(button.dataset.card);
                                                                                                                                            const card = tarotCards[index];

                                                                                                                                                    result.innerHTML = `
                                                                                                                                                                <span style="font-size:35px;color:#b59a68">
                                                                                                                                                                                ${card.symbol}
                                                                                                                                                                                            </span>
                                                                                                                                                                                                        <h3>${card.name}</h3>
                                                                                                                                                                                                                    <p>ARCANO ${card.number}</p>
                                                                                                                                                                                                                                <p>${card.meaning}</p>
                                                                                                                                                                                                                                        `;

                                                                                                                                                                                                                                                buttons.forEach(function(item) {
                                                                                                                                                                                                                                                            item.style.borderColor = "#b59a68";
                                                                                                                                                                                                                                                                    });

                                                                                                                                                                                                                                                                            button.style.borderColor = "#e5dac5";

                                                                                                                                                                                                                                                                                });

                                                                                                                                                                                                                                                                                });
                                                                                                                                                                                                                                                                                