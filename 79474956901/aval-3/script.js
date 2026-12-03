
// SELECIONAR OS BOTÕES DE CURTIDA

const likeButtons = document.querySelectorAll(".likeButton");

// ADICIONAR FUNCIONALIDADE DE CURTIR

likeButtons.forEach((button) => {

    button.addEventListener("click", () => {

            button.classList.toggle("liked");

                    const icon = button.querySelector("i");

                            if (button.classList.contains("liked")) {

                                        icon.classList.remove("bx-heart");
                                                    icon.classList.add("bxs-heart");

                                                            } else {

                                                                        icon.classList.remove("bxs-heart");
                                                                                    icon.classList.add("bx-heart");

                                                                                            }

                                                                                                });

                                                                                                });


                                                                                                // BOTÃO DE MENU

                                                                                                const menuButton = document.getElementById("menuButton");

                                                                                                menuButton.addEventListener("click", () => {

                                                                                                    alert("Menu do Instagram!");

                                                                                                    });
                                                                                                    