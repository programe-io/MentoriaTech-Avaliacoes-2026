
function publicar() {
  const texto = document.getElementById("texto");
    const conteudo = texto.value.trim();

      if (conteudo === "") {
          alert("Digite algo antes de publicar!");
              return;
                }

                  const post = document.createElement("article");
                    post.className = "post";

                      const usuario = document.createElement("strong");
                        usuario.textContent = "👤 Você";

                          const mensagem = document.createElement("p");
                            mensagem.textContent = conteudo;

                              const like = document.createElement("button");
                                like.className = "like";
                                  like.innerHTML = '❤️ Curtir <span>0</span>';
                                    like.onclick = function() {
                                        curtir(this);
                                          };

                                            const comentario = document.createElement("button");
                                              comentario.className = "comment";
                                                comentario.textContent = "💬 Comentar";
                                                  comentario.onclick = function() {
                                                      comentar(this);
                                                        };

                                                          const comentarios = document.createElement("div");
                                                            comentarios.className = "comments";

                                                              post.append(usuario, mensagem, like, comentario, comentarios);

                                                                document.getElementById("feed").prepend(post);
                                                                  texto.value = "";
                                                                  }

                                                                  function curtir(botao) {
                                                                    const numero = botao.querySelector("span");
                                                                      numero.textContent = Number(numero.textContent) + 1;
                                                                      }

                                                                      function comentar(botao) {
                                                                        const resposta = prompt("Digite seu comentário:");

                                                                          if (resposta && resposta.trim() !== "") {
                                                                              const area = botao.parentElement.querySelector(".comments");
                                                                                  const novo = document.createElement("p");
                                                                                      novo.textContent = "💬 " + resposta.trim();
                                                                                          area.appendChild(novo);
                                                                                            }
                                                                                            }
                                                                                            