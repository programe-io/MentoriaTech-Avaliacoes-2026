
// MEU LINKTREE ♡

// MENSAGEM DE BOAS-VINDAS
window.addEventListener("load", function() {
    console.log("Bem-vindo ao meu Linktree! ♡");
    });


    // ANIMAÇÃO DOS LINKS
    const links = document.querySelectorAll(".link");

    links.forEach(function(link) {

        link.addEventListener("mouseenter", function() {
                link.style.transform = "scale(1.04)";
                    });

                        link.addEventListener("mouseleave", function() {
                                link.style.transform = "scale(1)";
                                    });

                                    });


                                    // CONTADOR DE CLIQUES
                                    let contador = 0;

                                    links.forEach(function(link) {

                                        link.addEventListener("click", function() {

                                                contador++;

                                                        console.log("Cliques nos links: " + contador);

                                                            });

                                                            });


                                                            // MODO NOTURNO
                                                            const botaoTema = document.createElement("button");

                                                            botaoTema.textContent = "🌙 Modo noturno";

                                                            botaoTema.classList.add("botao-tema");

                                                            document.querySelector(".container")
                                                                .appendChild(botaoTema);

                                                                botaoTema.addEventListener("click", function() {

                                                                    document.body.classList.toggle("noturno");

                                                                        if (document.body.classList.contains("noturno")) {
                                                                                botaoTema.textContent = "☀️ Modo claro";
                                                                                    } else {
                                                                                            botaoTema.textContent = "🌙 Modo noturno";
                                                                                                }

                                                                                                });


                                                                                                // MENSAGEM DE DESPEDIDA
                                                                                                console.log("Obrigada por visitar meu cantinho! ♡");
                                                                                                