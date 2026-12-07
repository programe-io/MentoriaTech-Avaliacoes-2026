
let posts = JSON.parse(localStorage.getItem("postsGameZone")) || [
  {
      nome: "supercars",
          imagem: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=900",
              legenda: "Porsche: potência e elegância em uma só máquina! 🏎️🔥",
                  curtidas: 128,
                      comentarios: []
                        },
                          {
                              nome: "carros_luxo",
                                  imagem: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=900",
                                      legenda: "Qual seria sua escolha? 👀",
                                          curtidas: 95,
                                              comentarios: []
                                                }
                                                ];

                                                function salvar() {
                                                  localStorage.setItem("postsGameZone", JSON.stringify(posts));
                                                  }

                                                  function mostrarPagina(id) {
                                                    document.querySelectorAll(".pagina").forEach(p => {
                                                        p.classList.add("escondida");
                                                          });

                                                            document.getElementById(id).classList.remove("escondida");

                                                              if (id === "perfil") atualizarPerfil();
                                                                if (id === "explorar") atualizarExplorar();
                                                                }

                                                                function mostrarAviso(mensagem) {
                                                                  const aviso = document.getElementById("aviso");
                                                                    aviso.textContent = mensagem;
                                                                      aviso.style.display = "block";

                                                                        setTimeout(() => {
                                                                            aviso.style.display = "none";
                                                                              }, 2200);
                                                                              }

                                                                              function criarPost(post, indice) {
                                                                                const card = document.createElement("article");
                                                                                  card.className = "post";

                                                                                    const topo = document.createElement("div");
                                                                                      topo.className = "post-topo";

                                                                                        const avatar = document.createElement("div");
                                                                                          avatar.className = "mini-avatar";
                                                                                            avatar.textContent = "👤";

                                                                                              const nome = document.createElement("span");
                                                                                                nome.textContent = "@" + post.nome;

                                                                                                  topo.append(avatar, nome);

                                                                                                    const imagem = document.createElement("img");
                                                                                                      imagem.src = post.imagem;
                                                                                                        imagem.alt = "Publicação";
                                                                                                          imagem.onerror = () => imagem.style.display = "none";

                                                                                                            const acoes = document.createElement("div");
                                                                                                              acoes.className = "acoes";

                                                                                                                const curtir = document.createElement("button");
                                                                                                                  curtir.textContent = "♡";
                                                                                                                    curtir.onclick = () => {
                                                                                                                        post.curtidas++;
                                                                                                                            salvar();
                                                                                                                                renderizar();
                                                                                                                                  };

                                                                                                                                    const comentar = document.createElement("button");
                                                                                                                                      comentar.textContent = "💬";
                                                                                                                                        comentar.onclick = () => campo.focus();

                                                                                                                                          const salvarPost = document.createElement("button");
                                                                                                                                            salvarPost.textContent = "♧";
                                                                                                                                              salvarPost.onclick = () => mostrarAviso("Publicação salva!");

                                                                                                                                                acoes.append(curtir, comentar, salvarPost);

                                                                                                                                                  const legenda = document.createElement("div");
                                                                                                                                                    legenda.className = "legenda";
                                                                                                                                                      legenda.textContent = "❤️ " + post.curtidas + " curtidas | @" + post.nome + ": " + post.legenda;

                                                                                                                                                        const comentarios = document.createElement("div");
                                                                                                                                                          comentarios.className = "comentarios";

                                                                                                                                                            post.comentarios.forEach(c => {
                                                                                                                                                                const linha = document.createElement("p");
                                                                                                                                                                    linha.textContent = c;
                                                                                                                                                                        comentarios.appendChild(linha);
                                                                                                                                                                          });

                                                                                                                                                                            const campo = document.createElement("input");
                                                                                                                                                                              campo.placeholder = "Adicione um comentário...";

                                                                                                                                                                                const enviar = document.createElement("button");
                                                                                                                                                                                  enviar.textContent = "Publicar";
                                                                                                                                                                                    enviar.onclick = () => {
                                                                                                                                                                                        if (!campo.value.trim()) return;
                                                                                                                                                                                            post.comentarios.push(campo.value.trim());
                                                                                                                                                                                                salvar();
                                                                                                                                                                                                    renderizar();
                                                                                                                                                                                                      };

                                                                                                                                                                                                        const areaComentario = document.createElement("div");
                                                                                                                                                                                                          areaComentario.className = "campo-comentario";
                                                                                                                                                                                                            areaComentario.append(campo, enviar);

                                                                                                                                                                                                              card.append(topo, imagem, acoes, legenda, comentarios, areaComentario);
                                                                                                                                                                                                                return card;
                                                                                                                                                                                                                }

                                                                                                                                                                                                                function renderizar() {
                                                                                                                                                                                                                  const feed = document.getElementById("feed");
                                                                                                                                                                                                                    feed.innerHTML = "";

                                                                                                                                                                                                                      posts.forEach((post, indice) => {
                                                                                                                                                                                                                          feed.appendChild(criarPost(post, indice));
                                                                                                                                                                                                                            });

                                                                                                                                                                                                                              atualizarPerfil();
                                                                                                                                                                                                                              }

                                                                                                                                                                                                                              document.getElementById("formPost").addEventListener("submit", function(event) {
                                                                                                                                                                                                                                event.preventDefault();

                                                                                                                                                                                                                                  const nome = document.getElementById("nomePost").value.trim();
                                                                                                                                                                                                                                    const imagem = document.getElementById("imagemPost").value.trim();
                                                                                                                                                                                                                                      const legenda = document.getElementById("legendaPost").value.trim();

                                                                                                                                                                                                                                        if (!nome || !imagem || !legenda) return;

                                                                                                                                                                                                                                          posts.unshift({
                                                                                                                                                                                                                                              nome,
                                                                                                                                                                                                                                                  imagem,
                                                                                                                                                                                                                                                      legenda,
                                                                                                                                                                                                                                                          curtidas: 0,
                                                                                                                                                                                                                                                              comentarios: []
                                                                                                                                                                                                                                                                });

                                                                                                                                                                                                                                                                  salvar();
                                                                                                                                                                                                                                                                    renderizar();
                                                                                                                                                                                                                                                                      this.reset();
                                                                                                                                                                                                                                                                        mostrarPagina("inicio");
                                                                                                                                                                                                                                                                          mostrarAviso("Publicação compartilhada!");
                                                                                                                                                                                                                                                                          });

                                                                                                                                                                                                                                                                          function atualizarPerfil() {
                                                                                                                                                                                                                                                                            document.getElementById("totalPosts").textContent = posts.length;

                                                                                                                                                                                                                                                                              const grade = document.getElementById("gradePerfil");
                                                                                                                                                                                                                                                                                grade.innerHTML = "";

                                                                                                                                                                                                                                                                                  posts.forEach(post => {
                                                                                                                                                                                                                                                                                      const img = document.createElement("img");
                                                                                                                                                                                                                                                                                          img.src = post.imagem;
                                                                                                                                                                                                                                                                                              img.alt = "Publicação";
                                                                                                                                                                                                                                                                                                  grade.appendChild(img);
                                                                                                                                                                                                                                                                                                    });
                                                                                                                                                                                                                                                                                                    }

                                                                                                                                                                                                                                                                                                    function atualizarExplorar() {
                                                                                                                                                                                                                                                                                                      const grade = document.getElementById("gradeExplorar");
                                                                                                                                                                                                                                                                                                        grade.innerHTML = "";

                                                                                                                                                                                                                                                                                                          posts.forEach(post => {
                                                                                                                                                                                                                                                                                                              const img = document.createElement("img");
                                                                                                                                                                                                                                                                                                                  img.src = post.imagem;
                                                                                                                                                                                                                                                                                                                      img.alt = "Publicação";
                                                                                                                                                                                                                                                                                                                          grade.appendChild(img);
                                                                                                                                                                                                                                                                                                                            });
                                                                                                                                                                                                                                                                                                                            }

                                                                                                                                                                                                                                                                                                                            function pesquisar(valor) {
                                                                                                                                                                                                                                                                                                                              const termo = valor.toLowerCase();

                                                                                                                                                                                                                                                                                                                                const encontrados = posts.filter(post =>
                                                                                                                                                                                                                                                                                                                                    post.nome.toLowerCase().includes(termo) ||
                                                                                                                                                                                                                                                                                                                                        post.legenda.toLowerCase().includes(termo)
                                                                                                                                                                                                                                                                                                                                          );

                                                                                                                                                                                                                                                                                                                                            if (document.getElementById("explorar").classList.contains("escondida")) {
                                                                                                                                                                                                                                                                                                                                                mostrarPagina("explorar");
                                                                                                                                                                                                                                                                                                                                                  }

                                                                                                                                                                                                                                                                                                                                                    const grade = document.getElementById("gradeExplorar");
                                                                                                                                                                                                                                                                                                                                                      grade.innerHTML = "";

                                                                                                                                                                                                                                                                                                                                                        encontrados.forEach(post => {
                                                                                                                                                                                                                                                                                                                                                            const img = document.createElement("img");
                                                                                                                                                                                                                                                                                                                                                                img.src = post.imagem;
                                                                                                                                                                                                                                                                                                                                                                    img.alt = "Resultado da pesquisa";
                                                                                                                                                                                                                                                                                                                                                                        grade.appendChild(img);
                                                                                                                                                                                                                                                                                                                                                                          });
                                                                                                                                                                                                                                                                                                                                                                          }

                                                                                                                                                                                                                                                                                                                                                                          function editarPerfil() {
                                                                                                                                                                                                                                                                                                                                                                            mostrarAviso("Edição de perfil demonstrativa!");
                                                                                                                                                                                                                                                                                                                                                                            }

                                                                                                                                                                                                                                                                                                                                                                            renderizar();
                                                                                                                                                                                                                                                                                                                                                                            