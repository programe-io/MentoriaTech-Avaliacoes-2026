
// Selecionar o botão do menu
const menuButton = document.getElementById("menuButton");

// Selecionar o menu
const menu = document.getElementById("menu");

// Abrir e fechar o menu
menuButton.addEventListener("click", function() {

    menu.classList.toggle("hidden");

    });

    // Fechar o menu ao clicar fora dele
    document.addEventListener("click", function(event) {

        if (
                !menuButton.contains(event.target) &&
                        !menu.contains(event.target)
                            ) {
                                    menu.classList.add("hidden");
                                        }

                                        });
                                        