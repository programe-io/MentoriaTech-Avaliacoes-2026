
// Botão de menu
const menuButton = document.querySelector("#menu-button");

if (menuButton) {
    menuButton.addEventListener("click", () => {
            alert("Menu do Instagram!");
                });
                }

                // Botão de adicionar story
                const addStory = document.querySelector("#add-story");

                if (addStory) {
                    addStory.addEventListener("click", () => {
                            alert("Adicionar um novo story!");
                                });
                                }

                                // Curtir publicação
                                document.querySelectorAll(".like-button").forEach((button) => {
                                    button.addEventListener("click", () => {
                                            button.classList.toggle("liked");

                                                    if (button.classList.contains("liked")) {
                                                                button.style.color = "red";
                                                                            button.innerHTML = "♥ Curtido";
                                                                                    } else {
                                                                                                button.style.color = "black";
                                                                                                            button.innerHTML = "♡ Curtir";
                                                                                                                    }
                                                                                                                        });
                                                                                                                        });
                                                                                                                        