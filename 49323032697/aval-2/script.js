
function publicar() {
    let texto = document.getElementById("texto").value;

        if (texto.trim() === "") {
                alert("Digite alguma coisa!");
                        return;
                            }

                                let post = document.createElement("article");
                                    post.className = "post";

                                        let titulo = document.createElement("h3");
                                            titulo.textContent = "Águeda 🩷";

                                                let paragrafo = document.createElement("p");
                                                    paragrafo.textContent = texto;

                                                        let botao = document.createElement("button");
                                                            botao.textContent = "Curtir ❤️";
                                                                botao.onclick = function() {
                                                                        curtir(botao);
                                                                            };

                                                                                post.append(titulo, paragrafo, botao);

                                                                                    document.getElementById("feed").prepend(post);

                                                                                        document.getElementById("texto").value = "";
                                                                                        }

                                                                                        function curtir(botao) {
                                                                                            botao.textContent = "Curtido ❤️";
                                                                                            }
                                                                                            