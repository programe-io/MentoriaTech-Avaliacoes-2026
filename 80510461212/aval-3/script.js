
function curtir(botao) {
  const numero = botao.querySelector("span");

    if (botao.dataset.liked === "true") {
        numero.textContent = Number(numero.textContent) - 1;
            botao.dataset.liked = "false";
              } else {
                  numero.textContent = Number(numero.textContent) + 1;
                      botao.dataset.liked = "true";
                        }
                        }

                        function comentar(botao) {
                          const resposta = prompt("Digite seu comentário:");

                            if (resposta && resposta.trim() !== "") {
                                const area = botao.parentElement.querySelector(".comments");
                                    const comentario = document.createElement("p");

                                        comentario.textContent = "💬 " + resposta.trim();
                                            area.appendChild(comentario);
                                              }
                                              }

                                              function publicar() {
                                                const campo = document.getElementById("novaPost");
                                                  const texto = campo.value.trim();

                                                    if (texto === "") {
                                                        alert("Escreva algo antes de publicar!");
                                                            return;
                                                              }

                                                                const post = document.createElement("article");
                                                                  post.className = "post bg-white rounded-xl shadow mb-5 overflow-hidden";

                                                                    const usuario = document.createElement("div");
                                                                      usuario.className = "p-4 font-bold";
                                                                        usuario.textContent = "👤 Você";

                                                                          const mensagem = document.createElement("p");
                                                                            mensagem.className = "mt-3";
                                                                              mensagem.textContent = texto;

                                                                                const conteudo = document.createElement("div");
                                                                                  conteudo.className = "p-4";

                                                                                    const like = document.createElement("button");
                                                                                      like.className = "like-btn text-xl";
                                                                                        like.innerHTML = '❤️ <span>0</span>';
                                                                                          like.onclick = function() {
                                                                                              curtir(this);
                                                                                                };

                                                                                                  const comentario = document.createElement("button");
                                                                                                    comentario.className = "text-xl ml-3";
                                                                                                      comentario.textContent = "💬";
                                                                                                        comentario.onclick = function() {
                                                                                                            comentar(this);
                                                                                                              };

                                                                                                                const comentarios = document.createElement("div");
                                                                                                                  comentarios.className = "comments text-sm mt-2";

                                                                                                                    conteudo.append(like, comentario, mensagem, comentarios);
                                                                                                                      post.append(usuario, conteudo);

                                                                                                                        document.getElementById("feed").prepend(post);
                                                                                                                          campo.value = "";
                                                                                                                          }
                                                                                                                          