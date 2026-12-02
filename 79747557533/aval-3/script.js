
// SELECIONAR ELEMENTOS
const menuButton = document.querySelector(".menu-button");
const stories = document.querySelector(".stories");
const addStory = document.querySelector(".add-story");

// MENU
if (menuButton) {
    menuButton.addEventListener("click", function () {
            alert("Menu do Instagram!");
                });
                }

                // ADICIONAR STORY
                if (addStory) {
                    addStory.addEventListener("click", function () {
                            alert("Você clicou para adicionar um story!");
                                });
                                }

                                // ROLAGEM DOS STORIES
                                if (stories) {
                                    stories.addEventListener("wheel", function (event) {
                                            if (event.deltaY !== 0) {
                                                        stories.scrollLeft += event.deltaY;
                                                                }
                                                                    });
                                                                    }

                                                                    // MENSAGEM AO CLICAR NO STORY
                                                                    const storyItems = document.querySelectorAll(".story");

                                                                    storyItems.forEach(function (story) {
                                                                        story.addEventListener("click", function () {
                                                                                const name = story.querySelector(".story-name");

                                                                                        if (name) {
                                                                                                    alert("Você selecionou o story de " + name.textContent);
                                                                                                            }
                                                                                                                });
                                                                                                                });
                                                                                                                