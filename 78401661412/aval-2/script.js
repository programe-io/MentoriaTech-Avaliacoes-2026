
const formulario = document.getElementById("formPost");
const listaPosts = document.getElementById("listaPosts");

formulario.addEventListener("submit", function(event) {
  event.preventDefault();

    const titulo = document.getElementById("titulo").value.trim();
      const conteudo = document.getElementById("conteudo").value.trim();
        const imagem = document.getElementById("imagem").value.trim();

          if (!titulo || !conteudo) {
              alert("Preencha o título e o conteúdo!");
                  return;
                    }

                      const post = document.createElement("article");
                        post.className = "post";

                          if (imagem) {
                              const foto = document.createElement("img");
                                  foto.src = imagem;
                                      foto.alt = titulo;
                                          foto.onerror = function() {
                                                foto.remove();
                                                    };
                                                        post.appendChild(foto);
                                                          }

                                                            const informacoes = document.createElement("div");
                                                              informacoes.className = "post-info";

                                                                const tituloPost = document.createElement("h3");
                                                                  tituloPost.textContent = titulo;

                                                                    const textoPost = document.createElement("p");
                                                                      textoPost.textContent = conteudo;

                                                                        const data = document.createElement("span");
                                                                          data.className = "data";
                                                                            data.textContent = new Date().toLocaleDateString("pt-BR");

                                                                              informacoes.append(tituloPost, textoPost, data);
                                                                                post.appendChild(informacoes);

                                                                                  listaPosts.prepend(post);

                                                                                    formulario.reset();

                                                                                      alert("Publicação criada com sucesso!");
                                                                                      });
                                                                                      