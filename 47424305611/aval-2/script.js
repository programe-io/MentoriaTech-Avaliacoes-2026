const trackButton = document.getElementById("trackButton");
const trackResult = document.getElementById("trackResult");

const tracks = [
    "Nürburgring Nordschleife 🏁",
        "Circuit de Spa-Francorchamps 🏎️",
            "Suzuka Circuit 🔥",
                "Mount Panorama 🏁",
                    "Trial Mountain ⛰️",
                        "Monza Circuit 🇮🇹",
                            "Daytona International Speedway 🇺🇸"
                            ];

                            trackButton.addEventListener("click", function() {

                                const randomIndex = Math.floor(Math.random() * tracks.length);

                                    trackResult.textContent = "Pista selecionada: " + tracks[randomIndex];

                                    });