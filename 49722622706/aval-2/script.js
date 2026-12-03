
// Mensagem de boas-vindas
window.addEventListener("load", function() {
    console.log("Welcome to the Cry Baby World!");
    });

    // Interação com os álbuns e eras
    const eras = document.querySelectorAll(".era");

    eras.forEach(function(era) {

        era.addEventListener("click", function() {

                const name = era.querySelector("h3").textContent;

                        alert("Você entrou na era: " + name + " ♡");

                            });

                            });

                            // Interação com as músicas
                            const songs = document.querySelectorAll(".song");

                            songs.forEach(function(song) {

                                song.addEventListener("click", function() {

                                        const name = song.querySelector("h3").textContent;

                                                alert("Sua música selecionada foi: " + name + " 🎀");

                                                    });

                                                    });
                                                    