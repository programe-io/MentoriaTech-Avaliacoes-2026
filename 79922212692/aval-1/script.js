
(function () {
  function iniciarBlog() {
      const campoBusca = document.getElementById("campo-busca");
          const artigos = document.querySelectorAll(".card-artigo");
              const mensagem = document.getElementById("mensagem-vazia");
                  const ano = document.getElementById("ano");

                      // Atualizar ano automaticamente
                          if (ano) {
                                ano.textContent = new Date().getFullYear();
                                    }

                                        // Sistema de pesquisa dos artigos
                                            if (campoBusca) {
                                                  campoBusca.addEventListener("input", function () {
                                                          const pesquisa = campoBusca.value.toLowerCase();
                                                                  let encontrados = 0;

                                                                          artigos.forEach(function (artigo) {
                                                                                    const texto = artigo.textContent.toLowerCase();

                                                                                              if (texto.includes(pesquisa)) {
                                                                                                          artigo.style.display = "";
                                                                                                                      encontrados++;
                                                                                                                                } else {
                                                                                                                                            artigo.style.display = "none";
                                                                                                                                                      }
                                                                                                                                                              });

                                                                                                                                                                      if (mensagem) {
                                                                                                                                                                                mensagem.style.display =
                                                                                                                                                                                            encontrados > 0 ? "none" : "block";
                                                                                                                                                                                                    }
                                                                                                                                                                                                          });
                                                                                                                                                                                                              }
                                                                                                                                                                                                                }

                                                                                                                                                                                                                  if (document.readyState === "loading") {
                                                                                                                                                                                                                      document.addEventListener("DOMContentLoaded", iniciarBlog);
                                                                                                                                                                                                                        } else {
                                                                                                                                                                                                                            iniciarBlog();
                                                                                                                                                                                                                              }
                                                                                                                                                                                                                              })();
                                                                                                                                                                                                                              