// 1. Destacar o link ativo no menu de navegação (<nav>)
const linksMenu = document.querySelectorAll("nav a");

linksMenu.forEach((link) => {
    link.addEventListener("click", () => {
            linksMenu.forEach((item) => item.classList.remove("ativo"));
                    link.classList.add("ativo");
                        });
                        });

                        // 2. Sistema de curtidas nos posts
                        const botoesCurtir = document.querySelectorAll(".btn-curtir");

                        botoesCurtir.forEach((botao) => {
                            botao.addEventListener("click", () => {
                                    const contadorSpan = botao.querySelector("span");
                                            let total = Number(contadorSpan.textContent);

                                                    if (botao.classList.contains("curtido")) {
                                                                total -= 1;
                                                                            botao.classList.remove("curtido");
                                                                                    } else {
                                                                                                total += 1;
                                                                                                            botao.classList.add("curtido");
                                                                                                                    }

                                                                                                                            contadorSpan.textContent = total;
                                                                                                                                });
                                                                                                                                });

                                                                                                                                // 3. Adicionar novos comentários na página
                                                                                                                                const formComentario = document.getElementById("form-comentario");
                                                                                                                                const listaComentarios = document.getElementById("lista-comentarios");

                                                                                                                                formComentario.addEventListener("submit", (evento) => {
                                                                                                                                    evento.preventDefault();

                                                                                                                                        const nome = document.getElementById("nome-usuario").value.trim();
                                                                                                                                            const texto = document.getElementById("texto-comentario").value.trim();

                                                                                                                                                if (nome && texto) {
                                                                                                                                                        const item = document.createElement("li");
                                                                                                                                                                item.innerHTML = `<strong>${nome}:</strong> ${texto}`;
                                                                                                                                                                        listaComentarios.prepend(item);

                                                                                                                                                                                formComentario.reset();
                                                                                                                                                                                    }
                                                                                                                                                                                    });
                                                                                                                                                                                    