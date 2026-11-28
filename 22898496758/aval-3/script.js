
const feed = document.getElementById("feed");

const publicacoes = [
  {
      usuario: "nba.oficial",
          legenda: "O espetáculo do basquete nunca para! 🏀🔥",
              imagem: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=900",
                  likes: 250
                    },
                      {
                          usuario: "basketball",
                              legenda: "Treino duro hoje, vitória amanhã! 💪",
                                  imagem: "https://images.unsplash.com/photo-1519861531473-9200262188bf?w=900",
                                      likes: 180
                                        }
                                        ];

                                        function criarPost(usuario, legenda, imagem, likes = 0) {
                                          const post = document.createElement("article");
                                            post.className = "post";

                                              const titulo = document.createElement("h3");
                                                titulo.textContent = "🏀 " + usuario;

                                                  const texto = document.createElement("p");
                                                    texto.textContent = legenda;

                                                      post.appendChild(titulo);

                                                        if (imagem) {
                                                            const img = document.createElement("img");
                                                                img.src = imagem;
                                                                    img.alt = "Publicação de basquete";
                                                                        post.appendChild(img);
                                                                          }

                                                                            post.appendChild(texto);

                                                                              const acoes = document.createElement("div");
                                                                                acoes.className = "acoes";

                                                                                  const curtir = document.createElement("button");
                                                                                    curtir.textContent = "♡ Curtir";

                                                                                      const comentar = document.createElement("button");
                                                                                        comentar.textContent = "💬 Comentar";

                                                                                          acoes.append(curtir, comentar);

                                                                                            const contador = document.createElement("p");
                                                                                              contador.className = "likes";
                                                                                                contador.textContent = likes + " curtidas";

                                                                                                  const comentarios = document.createElement("div");
                                                                                                    comentarios.className = "comentarios";

                                                                                                      post.append(acoes, contador, comentarios);

                                                                                                        let curtido = false;

                                                                                                          curtir.onclick = () => {
                                                                                                              curtido = !curtido;
                                                                                                                  likes += curtido ? 1 : -1;

                                                                                                                      curtir.textContent = curtido ? "❤️ Curtido" : "♡ Curtir";
                                                                                                                          contador.textContent = likes + " curtidas";
                                                                                                                            };

                                                                                                                              comentar.onclick = () => {
                                                                                                                                  const resposta = prompt("Digite seu comentário:");

                                                                                                                                      if (resposta && resposta.trim()) {
                                                                                                                                            const novoComentario = document.createElement("p");
                                                                                                                                                  novoComentario.textContent = "Você: " + resposta;
                                                                                                                                                        comentarios.appendChild(novoComentario);
                                                                                                                                                            }
                                                                                                                                                              };

                                                                                                                                                                return post;
                                                                                                                                                                }

                                                                                                                                                                function mostrarPublicacoes() {
                                                                                                                                                                  feed.innerHTML = "";

                                                                                                                                                                    publicacoes.forEach(item => {
                                                                                                                                                                        feed.appendChild(
                                                                                                                                                                              criarPost(item.usuario, item.legenda, item.imagem, item.likes)
                                                                                                                                                                                  );
                                                                                                                                                                                    });
                                                                                                                                                                                    }

                                                                                                                                                                                    document.getElementById("publicar").onclick = () => {
                                                                                                                                                                                      const legenda = document.getElementById("legenda").value.trim();
                                                                                                                                                                                        const imagem = document.getElementById("imagem").value.trim();

                                                                                                                                                                                          if (!legenda) {
                                                                                                                                                                                              alert("Escreva uma legenda!");
                                                                                                                                                                                                  return;
                                                                                                                                                                                                    }

                                                                                                                                                                                                      publicacoes.unshift({
                                                                                                                                                                                                          usuario: "voce",
                                                                                                                                                                                                              legenda: legenda,
                                                                                                                                                                                                                  imagem: imagem,
                                                                                                                                                                                                                      likes: 0
                                                                                                                                                                                                                        });

                                                                                                                                                                                                                          mostrarPublicacoes();

                                                                                                                                                                                                                            document.getElementById("legenda").value = "";
                                                                                                                                                                                                                              document.getElementById("imagem").value = "";
                                                                                                                                                                                                                              };

                                                                                                                                                                                                                              document.getElementById("tema").onclick = () => {
                                                                                                                                                                                                                                document.body.classList.toggle("escuro");
                                                                                                                                                                                                                                };

                                                                                                                                                                                                                                document.getElementById("pesquisa").oninput = (evento) => {
                                                                                                                                                                                                                                  const termo = evento.target.value.toLowerCase();

                                                                                                                                                                                                                                    document.querySelectorAll(".post").forEach(post => {
                                                                                                                                                                                                                                        post.style.display = post.textContent.toLowerCase().includes(termo)
                                                                                                                                                                                                                                              ? "block"
                                                                                                                                                                                                                                                    : "none";
                                                                                                                                                                                                                                                      });
                                                                                                                                                                                                                                                      };

                                                                                                                                                                                                                                                      mostrarPublicacoes();
                                                                                                                                                                                                                                                      