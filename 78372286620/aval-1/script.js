
function toggleMenu() {
    document.querySelector("nav").classList.toggle("active");
    }

    function filterGames(category) {
        const games = document.querySelectorAll(".game-card");

            games.forEach(game => {
                    if (category === "todos" ||
                                game.dataset.category === category) {
                                            game.style.display = "block";
                                                    } else {
                                                                game.style.display = "none";
                                                                        }
                                                                            });

                                                                                checkResults();
                                                                                }

                                                                                function searchGames() {
                                                                                    const search = document
                                                                                            .getElementById("search")
                                                                                                    .value.toLowerCase();

                                                                                                        const games = document.querySelectorAll(".game-card");

                                                                                                            games.forEach(game => {
                                                                                                                    const name = game.querySelector("h3")
                                                                                                                                .textContent.toLowerCase();

                                                                                                                                        game.style.display = name.includes(search)
                                                                                                                                                    ? "block"
                                                                                                                                                                : "none";
                                                                                                                                                                    });

                                                                                                                                                                        checkResults();
                                                                                                                                                                        }

                                                                                                                                                                        function checkResults() {
                                                                                                                                                                            const games = document.querySelectorAll(".game-card");

                                                                                                                                                                                const visible = [...games].some(game =>
                                                                                                                                                                                        game.style.display !== "none"
                                                                                                                                                                                            );

                                                                                                                                                                                                document.getElementById("noResults").hidden = visible;
                                                                                                                                                                                                }

                                                                                                                                                                                                function playGame(name) {
                                                                                                                                                                                                    alert(
                                                                                                                                                                                                            "Você selecionou: " + name +
                                                                                                                                                                                                                    "\n\nEste jogo ainda precisa de um link ou arquivo para funcionar."
                                                                                                                                                                                                                        );
                                                                                                                                                                                                                        }
                                                                                                                                                                                                                        