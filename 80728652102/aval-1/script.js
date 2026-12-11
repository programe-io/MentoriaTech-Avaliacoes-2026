
function adicionarPost() {
    let titulo = document.getElementById("titulo").value;
        let conteudo = document.getElementById("conteudo").value;

            if (titulo.trim() === "" || conteudo.trim() === "") {
                    alert("Preencha todos os campos!");
                            return;
                                }

                                    let post = document.createElement("article");
                                        post.className = "post";

                                            let novoTitulo = document.createElement("h3");
                                                novoTitulo.textContent = titulo;

                                                    let novoConteudo = document.createElement("p");
                                                        novoConteudo.textContent = conteudo;

                                                            post.appendChild(novoTitulo);
                                                                post.appendChild(novoConteudo);

                                                                    document.getElementById("posts").prepend(post);

                                                                        document.getElementById("titulo").value = "";
                                                                            document.getElementById("conteudo").value = "";

                                                                                alert("Publicação adicionada com sucesso!");
                                                                                }
                                                                                