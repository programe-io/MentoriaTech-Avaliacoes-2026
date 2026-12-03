
// Mensagem de boas-vindas
window.addEventListener("load", function() {
    console.log("Welcome to the world of Lana Del Rey!");
    });

    // Efeito de destaque nos álbuns
    const albums = document.querySelectorAll(".album");

    albums.forEach(function(album) {

        album.addEventListener("click", function() {

                const name = album.querySelector("h3").textContent;

                        alert("Você selecionou o álbum: " + name);

                            });

                            });

                            // Efeito de rolagem suave nos links
                            const links = document.querySelectorAll('nav a');

                            links.forEach(function(link) {

                                link.addEventListener("click", function() {
                                        console.log("Navegando pelo universo de Lana Del Rey...");
                                            });

                                            });
                                            