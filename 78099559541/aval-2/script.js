
// EFEITO NOS BOTÕES DO LINKTREE

document.addEventListener("DOMContentLoaded", function () {
    const links = document.querySelectorAll(".link");

        links.forEach(function (link) {
                link.addEventListener("click", function () {
                            link.style.opacity = "0.7";

                                        setTimeout(function () {
                                                        link.style.opacity = "1";
                                                                    }, 200);
                                                                            });
                                                                                });

                                                                                    console.log("Linktree carregado com sucesso!");
                                                                                    });