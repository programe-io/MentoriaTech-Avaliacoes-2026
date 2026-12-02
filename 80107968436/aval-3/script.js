
// BOTÃO DE MENU
const menu = document.querySelector("header button");

menu.addEventListener("click", function() {
    alert("Menu do Instagram!");
    });


    // ADICIONAR STORY
    const adicionarStory = document.querySelector(".story-add");

    if (adicionarStory) {
        adicionarStory.addEventListener("click", function() {
                alert("Adicionar um novo story!");
                    });
                    }


                    // CURTIR PUBLICAÇÃO
                    const curtidas = document.querySelectorAll(".curtir");

                    curtidas.forEach(function(botao) {

                        botao.addEventListener("click", function() {

                                botao.classList.toggle("curtido");

                                        if (botao.classList.contains("curtido")) {
                                                    botao.innerHTML = "❤️";
                                                            } else {
                                                                        botao.innerHTML = "🤍";
                                                                                }

                                                                                    });

                                                                                    });
                                                                                    