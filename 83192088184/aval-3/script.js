
const publicacoes = [
  {
      usuario: "ana",
          perfil: "https://i.pravatar.cc/100?img=5",
              foto: "https://picsum.photos/id/1011/600/600",
                  legenda: "Vivendo momentos especiais! 💗",
                      curtidas: 125
                        },
                          {
                              usuario: "julia",
                                  perfil: "https://i.pravatar.cc/100?img=9",
                                      foto: "https://picsum.photos/id/1027/600/600",
                                          legenda: "Um dia incrível! ✨",
                                              curtidas: 89
                                                },
                                                  {
                                                      usuario: "pedro",
                                                          perfil: "https://i.pravatar.cc/100?img=12",
                                                              foto: "https://picsum.photos/id/1005/600/600",
                                                                  legenda: "Só agradeço! ❤️",
                                                                      curtidas: 210
                                                                        }
                                                                        ];

                                                                        const feed = document.getElementById("feed");

                                                                        function carregarPosts() {
                                                                          feed.innerHTML = "";

                                                                            publicacoes.forEach((post, index) => {
                                                                                const elemento = document.createElement("article");
                                                                                    elemento.className = "post";

                                                                                        elemento.innerHTML = `
                                                                                              <div class="post-header">
                                                                                                      <img src="${post.perfil}">
                                                                                                              <span>${post.usuario}</span>
                                                                                                                    </div>

                                                                                                                          <img class="post-image" src="${post.foto}">

                                                                                                                                <div class="post-actions">
                                                                                                                                        <button id="like-${index}" onclick="curtir(${index})">♡</button>
                                                                                                                                                <button onclick="comentar(${index})">♧</button>
                                                                                                                                                        <button onclick="compartilhar()">➤</button>
                                                                                                                                                              </div>

                                                                                                                                                                    <div class="post-info">
                                                                                                                                                                            <strong id="likes-${index}">
                                                                                                                                                                                      ${post.curtidas} curtidas
                                                                                                                                                                                              </strong>
                                                                                                                                                                                                      <p><strong>${post.usuario}</strong> ${post.legenda}</p>
                                                                                                                                                                                                              <p id="comentarios-${index}"></p>
                                                                                                                                                                                                                    </div>
                                                                                                                                                                                                                        `;

                                                                                                                                                                                                                            feed.appendChild(elemento);
                                                                                                                                                                                                                              });
                                                                                                                                                                                                                              }

                                                                                                                                                                                                                              function curtir(index) {
                                                                                                                                                                                                                                const botao = document.getElementById(`like-${index}`);
                                                                                                                                                                                                                                  const texto = document.getElementById(`likes-${index}`);

                                                                                                                                                                                                                                    if (botao.classList.contains("liked")) {
                                                                                                                                                                                                                                        publicacoes[index].curtidas--;
                                                                                                                                                                                                                                            botao.classList.remove("liked");
                                                                                                                                                                                                                                                botao.innerText = "♡";
                                                                                                                                                                                                                                                  } else {
                                                                                                                                                                                                                                                      publicacoes[index].curtidas++;
                                                                                                                                                                                                                                                          botao.classList.add("liked");
                                                                                                                                                                                                                                                              botao.innerText = "♥";
                                                                                                                                                                                                                                                                }

                                                                                                                                                                                                                                                                  texto.innerText = publicacoes[index].curtidas + " curtidas";
                                                                                                                                                                                                                                                                  }

                                                                                                                                                                                                                                                                  function comentar(index) {
                                                                                                                                                                                                                                                                    const comentario = prompt("Digite seu comentário:");

                                                                                                                                                                                                                                                                      if (comentario) {
                                                                                                                                                                                                                                                                          document.getElementById(`comentarios-${index}`).innerText =
                                                                                                                                                                                                                                                                                "💬 " + comentario;
                                                                                                                                                                                                                                                                                  }
                                                                                                                                                                                                                                                                                  }

                                                                                                                                                                                                                                                                                  function compartilhar() {
                                                                                                                                                                                                                                                                                    alert("Publicação pronta para compartilhar!");
                                                                                                                                                                                                                                                                                    }

                                                                                                                                                                                                                                                                                    function mostrarInicio() {
                                                                                                                                                                                                                                                                                      carregarPosts();
                                                                                                                                                                                                                                                                                      }

                                                                                                                                                                                                                                                                                      function mostrarBusca() {
                                                                                                                                                                                                                                                                                        const pesquisa = prompt("Qual perfil você deseja procurar?");
                                                                                                                                                                                                                                                                                          if (pesquisa) {
                                                                                                                                                                                                                                                                                              alert("Você pesquisou: " + pesquisa);
                                                                                                                                                                                                                                                                                                }
                                                                                                                                                                                                                                                                                                }

                                                                                                                                                                                                                                                                                                function novoPost() {
                                                                                                                                                                                                                                                                                                  const foto = prompt("Cole o link de uma imagem:");
                                                                                                                                                                                                                                                                                                    if (!foto) return;

                                                                                                                                                                                                                                                                                                      publicacoes.unshift({
                                                                                                                                                                                                                                                                                                          usuario: "meu_perfil",
                                                                                                                                                                                                                                                                                                              perfil: "https://i.pravatar.cc/100?img=1",
                                                                                                                                                                                                                                                                                                                  foto: foto,
                                                                                                                                                                                                                                                                                                                      legenda: "Minha nova publicação! 💗",
                                                                                                                                                                                                                                                                                                                          curtidas: 0
                                                                                                                                                                                                                                                                                                                            });

                                                                                                                                                                                                                                                                                                                              carregarPosts();
                                                                                                                                                                                                                                                                                                                              }

                                                                                                                                                                                                                                                                                                                              function mostrarCurtidas() {
                                                                                                                                                                                                                                                                                                                                alert("Suas notificações aparecerão aqui!");
                                                                                                                                                                                                                                                                                                                                }

                                                                                                                                                                                                                                                                                                                                function mostrarPerfil() {
                                                                                                                                                                                                                                                                                                                                  alert("Perfil: meu_perfil");
                                                                                                                                                                                                                                                                                                                                  }

                                                                                                                                                                                                                                                                                                                                  carregarPosts();
                                                                                                                                                                                                                                                                                                                                  