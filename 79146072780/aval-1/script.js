
/* SISTEMA DE CURTIDAS */

const botoesCurtir = document.querySelectorAll(".curtir");

botoesCurtir.forEach(function(botao) {

    let curtido = false;
        let contador = 0;

            botao.addEventListener("click", function() {

                    const numero = botao.querySelector("span");

                            if (curtido) {
                                        contador--;
                                                    curtido = false;
                                                                botao.classList.remove("liked");
                                                                        } else {
                                                                                    contador++;
                                                                                                curtido = true;
                                                                                                            botao.classList.add("liked");
                                                                                                                    }

                                                                                                                            numero.textContent = contador;

                                                                                                                                });

                                                                                                                                });


                                                                                                                                /* SISTEMA DE COMENTÁRIOS */

                                                                                                                                const formulario = document.getElementById("form-comentario");

                                                                                                                                const listaComentarios = document.getElementById("lista-comentarios");

                                                                                                                                formulario.addEventListener("submit", function(event) {

                                                                                                                                    event.preventDefault();

                                                                                                                                        const nome = document.getElementById("nome").value.trim();

                                                                                                                                            const texto = document.getElementById("comentario").value.trim();

                                                                                                                                                if (nome === "" || texto === "") {
                                                                                                                                                        alert("Preencha todos os campos!");
                                                                                                                                                                return;
                                                                                                                                                                    }

                                                                                                                                                                        const comentario = document.createElement("div");
                                                                                                                                                                            comentario.classList.add("comentario-card");

                                                                                                                                                                                const titulo = document.createElement("h4");
                                                                                                                                                                                    titulo.textContent = "👤 " + nome;

                                                                                                                                                                                        const mensagem = document.createElement("p");
                                                                                                                                                                                            mensagem.textContent = texto;

                                                                                                                                                                                                comentario.appendChild(titulo);
                                                                                                                                                                                                    comentario.appendChild(mensagem);

                                                                                                                                                                                                        listaComentarios.prepend(comentario);

                                                                                                                                                                                                            formulario.reset();

                                                                                                                                                                                                                alert("Comentário publicado com sucesso!");

                                                                                                                                                                                                                });


                                                                                                                                                                                                                /* MENSAGEM DE BOAS-VINDAS */

                                                                                                                                                                                                                console.log("Bem-vindo ao Futebol Craque!");
                                                                                                                                                                                                                console.log("Site desenvolvido por Felipe Apelão ⚽");
                                                                                                                                                                                                                