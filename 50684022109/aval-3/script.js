
// Seleciona o botão do menu
const menuButton = document.querySelector("#menuButton");

// Seleciona a área de stories
const stories = document.querySelector(".stories");

// Ação do botão de menu
if (menuButton) {
    menuButton.addEventListener("click", function () {
            alert("Menu do Instagram!");
                });
                }

                // Adicionar um novo story
                const addStory = document.querySelector("#addStory");

                if (addStory) {
                    addStory.addEventListener("click", function () {
                            alert("Adicionar um novo story!");
                                });
                                }

                                // Curtir postagem
                                const likeButton = document.querySelector("#likeButton");

                                if (likeButton) {
                                    likeButton.addEventListener("click", function () {
                                            likeButton.classList.toggle("liked");

                                                    if (likeButton.classList.contains("liked")) {
                                                                likeButton.innerHTML = "❤️";
                                                                        } else {
                                                                                    likeButton.innerHTML = "🤍";
                                                                                            }
                                                                                                });
                                                                                                }

                                                                                                console.log("Clone do Instagram iniciado!");
                                                                                                