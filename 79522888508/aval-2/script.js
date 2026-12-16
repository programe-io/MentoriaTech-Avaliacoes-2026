const formPost = document.getElementById("form-post");
const inputAutor = document.getElementById("autor");
const inputMensagem = document.getElementById("mensagem");
const inputBusca = document.getElementById("busca-feed");
const listaPosts = document.getElementById("lista-posts");

let posts = [
  {
      id: 1,
          autor: "Mentoria Tech",
              mensagem: "Bem-vindos ao Mini Feed Social! Crie uma nova postagem acima ou curta esta.",
                  likes: 2,
                      curtido: false
                        }
                        ];

                        function renderizarPosts(filtro = "") {
                          const termo = filtro.trim().toLowerCase();
                            const filtrados = posts.filter(
                                (post) =>
                                      post.autor.toLowerCase().includes(termo) ||
                                            post.mensagem.toLowerCase().includes(termo)
                                              );

                                                listaPosts.innerHTML = "";

                                                  if (filtrados.length === 0) {
                                                      listaPosts.innerHTML = "<p>Nenhuma postagem encontrada.</p>";
                                                          return;
                                                            }

                                                              filtrados.forEach((post) => {
                                                                  const artigo = document.createElement("article");
                                                                      artigo.className = "post";

                                                                          artigo.innerHTML = `
                                                                                <div class="post-topo">
                                                                                        <span class="post-autor">@${post.autor}</span>
                                                                                              </div>
                                                                                                    <p class="post-texto">${post.mensagem}</p>
                                                                                                          <button
                                                                                                                  type="button"
                                                                                                                          class="btn-like ${post.curtido ? "curtido" : ""}"
                                                                                                                                  data-id="${post.id}"
                                                                                                                                        >
                                                                                                                                                👍 Curtir (${post.likes})
                                                                                                                                                      </button>
                                                                                                                                                          `;

                                                                                                                                                              listaPosts.appendChild(artigo);
                                                                                                                                                                });
                                                                                                                                                                }

                                                                                                                                                                formPost.addEventListener("submit", (event) => {
                                                                                                                                                                  event.preventDefault();

                                                                                                                                                                    const autor = inputAutor.value.trim();
                                                                                                                                                                      const mensagem = inputMensagem.value.trim();
                                                                                                                                                                        if (!autor || !mensagem) return;

                                                                                                                                                                          posts.unshift({
                                                                                                                                                                              id: Date.now(),
                                                                                                                                                                                  autor,
                                                                                                                                                                                      mensagem,
                                                                                                                                                                                          likes: 0,
                                                                                                                                                                                              curtido: false
                                                                                                                                                                                                });

                                                                                                                                                                                                  formPost.reset();
                                                                                                                                                                                                    renderizarPosts(inputBusca.value);
                                                                                                                                                                                                    });

                                                                                                                                                                                                    listaPosts.addEventListener("click", (event) => {
                                                                                                                                                                                                      const botao = event.target.closest(".btn-like");
                                                                                                                                                                                                        if (!botao) return;

                                                                                                                                                                                                          const id = Number(botao.dataset.id);
                                                                                                                                                                                                            const post = posts.find((item) => item.id === id);
                                                                                                                                                                                                              if (!post) return;

                                                                                                                                                                                                                post.curtido = !post.curtido;
                                                                                                                                                                                                                  post.likes += post.curtido ? 1 : -1;

                                                                                                                                                                                                                    renderizarPosts(inputBusca.value);
                                                                                                                                                                                                                    });

                                                                                                                                                                                                                    inputBusca.addEventListener("input", (event) => {
                                                                                                                                                                                                                      renderizarPosts(event.target.value);
                                                                                                                                                                                                                      });

                                                                                                                                                                                                                      renderizarPosts();
                                                                                                                                                                                                                      