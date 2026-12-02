
document.addEventListener("DOMContentLoaded", function () {

  // Mensagem de boas-vindas
    console.log("Bem-vindo à página de José!");

      // Seleciona todos os links
        const links = document.querySelectorAll(".link");

          // Interação com os links
            links.forEach(function (link) {

                link.addEventListener("click", function () {

                      const nome = link.querySelector(".txt");

                            if (nome) {
                                    console.log(
                                              "Você acessou: " + nome.childNodes[0].textContent.trim()
                                                      );
                                                            }

                                                                });

                                                                  });

                                                                    // Efeito de entrada da página
                                                                      const principal = document.querySelector("main");

                                                                        if (principal) {
                                                                            principal.style.opacity = "0";

                                                                                principal.style.transition = "opacity 0.8s ease";

                                                                                    setTimeout(function () {
                                                                                          principal.style.opacity = "1";
                                                                                              }, 100);
                                                                                                }

                                                                                                });
                                                                                                