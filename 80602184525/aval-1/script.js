
function publicar() {

    const titulo = document.getElementById("titulo").value;
        const conteudo = document.getElementById("conteudo").value;

            if (titulo.trim() === "" || conteudo.trim() === "") {
                    alert("Preencha o título e o conteúdo!");
                            return;
                                }

                                    const post = document.createElement("article");
                                        post.className = "post";

                                            const novoTitulo = document.createElement("h3");
                                                novoTitulo.textContent = titulo;

                                                    const novoConteudo = document.createElement("p");
                                                        novoConteudo.textContent = conteudo;

                                                            post.appendChild(novoTitulo);
                                                                post.appendChild(novoConteudo);

                                                                    document.getElementById("novos-posts").prepend(post);

                                                                        document.getElementById("titulo").value = "";
                                                                            document.getElementById("conteudo").value = "";

                                                                                alert("Texto publicado com sucesso!");
                                                                                }
                                                                                