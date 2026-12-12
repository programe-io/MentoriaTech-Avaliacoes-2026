
function mostrarTela(id) {
  document.querySelectorAll(".tela").forEach(tela => {
      tela.classList.remove("ativa");
        });

          document.getElementById(id).classList.add("ativa");
            window.scrollTo(0, 0);
            }

            // CURTIR PUBLICAÇÃO
            function curtir(botao) {
              botao.classList.toggle("curtido");

                if (botao.classList.contains("curtido")) {
                    botao.innerHTML = "♥";
                      } else {
                          botao.innerHTML = "♡";
                            }
                            }

                            // SALVAR PUBLICAÇÃO
                            function salvar(botao) {
                              botao.classList.toggle("salvo");
                                botao.innerHTML = botao.classList.contains("salvo") ? "▣" : "♧";
                                }

                                // COMENTÁRIOS
                                function focarComentario(botao) {
                                  const post = botao.closest(".post");
                                    post.querySelector(".comentario-box input").focus();
                                    }

                                    function comentar(botao) {
                                      const post = botao.closest(".post");
                                        const input = post.querySelector(".comentario-box input");
                                          const texto = input.value.trim();

                                            if (!texto) {
                                                alert("Digite um comentário!");
                                                    return;
                                                      }

                                                        const comentario = document.createElement("p");
                                                          comentario.innerHTML = "<b>keselly</b> " +
                                                              texto.replace(/&/g, "&amp;")
                                                                       .replace(/</g, "&lt;")
                                                                                .replace(/>/g, "&gt;");

                                                                                  post.insertBefore(comentario, post.querySelector(".comentario-box"));
                                                                                    input.value = "";
                                                                                    }

                                                                                    // STORIES
                                                                                    const stories = [
                                                                                      {
                                                                                          nome: "Seu story",
                                                                                              foto: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=900"
                                                                                                },
                                                                                                  {
                                                                                                      nome: "Lucas",
                                                                                                          foto: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=900"
                                                                                                            },
                                                                                                              {
                                                                                                                  nome: "Mariana",
                                                                                                                      foto: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=900"
                                                                                                                        },
                                                                                                                          {
                                                                                                                              nome: "Gabriel",
                                                                                                                                  foto: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=900"
                                                                                                                                    },
                                                                                                                                      {
                                                                                                                                          nome: "Ana",
                                                                                                                                              foto: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=900"
                                                                                                                                                },
                                                                                                                                                  {
                                                                                                                                                      nome: "Pedro",
                                                                                                                                                          foto: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=900"
                                                                                                                                                            }
                                                                                                                                                            ];

                                                                                                                                                            let storyAtual = 0;

                                                                                                                                                            function abrirStory(numero) {
                                                                                                                                                              storyAtual = numero;

                                                                                                                                                                document.getElementById("storyImagem").src =
                                                                                                                                                                    stories[numero].foto;

                                                                                                                                                                      document.getElementById("storyNome").textContent =
                                                                                                                                                                          stories[numero].nome;

                                                                                                                                                                            document.getElementById("storyModal").classList.add("aberto");

                                                                                                                                                                              const progresso = document.getElementById("storyProgresso");
                                                                                                                                                                                progresso.style.transition = "none";
                                                                                                                                                                                  progresso.style.width = "0%";

                                                                                                                                                                                    setTimeout(() => {
                                                                                                                                                                                        progresso.style.transition = "width 5s linear";
                                                                                                                                                                                            progresso.style.width = "100%";
                                                                                                                                                                                              }, 50);
                                                                                                                                                                                              }

                                                                                                                                                                                              function fecharStory() {
                                                                                                                                                                                                document.getElementById("storyModal").classList.remove("aberto");
                                                                                                                                                                                                }

                                                                                                                                                                                                // MENSAGENS
                                                                                                                                                                                                function abrirConversa(nome) {
                                                                                                                                                                                                  document.getElementById("nomeConversa").textContent = nome;
                                                                                                                                                                                                    document.getElementById("historico").innerHTML = "";

                                                                                                                                                                                                      mostrarTela("chat");

                                                                                                                                                                                                        adicionarBalao("Olá! Tudo bem?", false);
                                                                                                                                                                                                        }

                                                                                                                                                                                                        function adicionarBalao(texto, proprio) {
                                                                                                                                                                                                          const historico = document.getElementById("historico");
                                                                                                                                                                                                            const balao = document.createElement("div");

                                                                                                                                                                                                              balao.className = proprio ? "balao eu" : "balao";
                                                                                                                                                                                                                balao.textContent = texto;

                                                                                                                                                                                                                  historico.appendChild(balao);
                                                                                                                                                                                                                    historico.scrollTop = historico.scrollHeight;
                                                                                                                                                                                                                    }

                                                                                                                                                                                                                    function enviarMensagem() {
                                                                                                                                                                                                                      const input = document.getElementById("textoMensagem");
                                                                                                                                                                                                                        const texto = input.value.trim();

                                                                                                                                                                                                                          if (!texto) return;

                                                                                                                                                                                                                            adicionarBalao(texto, true);
                                                                                                                                                                                                                              input.value = "";
                                                                                                                                                                                                                              }

                                                                                                                                                                                                                              document.getElementById("textoMensagem").addEventListener(
                                                                                                                                                                                                                                "keydown", function(event) {
                                                                                                                                                                                                                                    if (event.key === "Enter") enviarMensagem();
                                                                                                                                                                                                                                      }
                                                                                                                                                                                                                                      );

                                                                                                                                                                                                                                      // ESCOLHER FOTO
                                                                                                                                                                                                                                      let fotoSelecionada = "";

                                                                                                                                                                                                                                      document.getElementById("fotoNova").addEventListener("change", function() {
                                                                                                                                                                                                                                        const arquivo = this.files[0];

                                                                                                                                                                                                                                          if (!arquivo) return;

                                                                                                                                                                                                                                            fotoSelecionada = URL.createObjectURL(arquivo);

                                                                                                                                                                                                                                              const previa = document.getElementById("previa");
                                                                                                                                                                                                                                                previa.src = fotoSelecionada;
                                                                                                                                                                                                                                                });

                                                                                                                                                                                                                                                // PUBLICAR FOTO
                                                                                                                                                                                                                                                function publicarFoto() {
                                                                                                                                                                                                                                                  if (!fotoSelecionada) {
                                                                                                                                                                                                                                                      alert("Escolha uma foto primeiro!");
                                                                                                                                                                                                                                                          return;
                                                                                                                                                                                                                                                            }

                                                                                                                                                                                                                                                              const legenda = document.getElementById("legenda").value;
                                                                                                                                                                                                                                                                const publicacoes = document.getElementById("publicacoes");

                                                                                                                                                                                                                                                                  const post = document.createElement("article");
                                                                                                                                                                                                                                                                    post.className = "post";

                                                                                                                                                                                                                                                                      const usuario = document.createElement("div");
                                                                                                                                                                                                                                                                        usuario.className = "post-user";

                                                                                                                                                                                                                                                                          const avatar = document.createElement("img");
                                                                                                                                                                                                                                                                            avatar.src = document.getElementById("fotoPerfil").src;

                                                                                                                                                                                                                                                                              const nome = document.createElement("b");
                                                                                                                                                                                                                                                                                nome.textContent = "keselly";

                                                                                                                                                                                                                                                                                  usuario.appendChild(avatar);
                                                                                                                                                                                                                                                                                    usuario.appendChild(nome);

                                                                                                                                                                                                                                                                                      const foto = document.createElement("img");
                                                                                                                                                                                                                                                                                        foto.className = "post-photo";
                                                                                                                                                                                                                                                                                          foto.src = fotoSelecionada;

                                                                                                                                                                                                                                                                                            const acoes = document.createElement("div");
                                                                                                                                                                                                                                                                                              acoes.className = "post-actions";

                                                                                                                                                                                                                                                                                                const curtirBotao = document.createElement("button");
                                                                                                                                                                                                                                                                                                  curtirBotao.innerHTML = "♡";
                                                                                                                                                                                                                                                                                                    curtirBotao.onclick = function() {
                                                                                                                                                                                                                                                                                                        curtir(this);
                                                                                                                                                                                                                                                                                                          };

                                                                                                                                                                                                                                                                                                            const comentarioBotao = document.createElement("button");
                                                                                                                                                                                                                                                                                                              comentarioBotao.innerHTML = "♧";
                                                                                                                                                                                                                                                                                                                comentarioBotao.onclick = function() {
                                                                                                                                                                                                                                                                                                                    focarComentario(this);
                                                                                                                                                                                                                                                                                                                      };

                                                                                                                                                                                                                                                                                                                        const enviarBotao = document.createElement("button");
                                                                                                                                                                                                                                                                                                                          enviarBotao.innerHTML = "➤";
                                                                                                                                                                                                                                                                                                                            enviarBotao.onclick = function() {
                                                                                                                                                                                                                                                                                                                                mostrarTela("mensagens");
                                                                                                                                                                                                                                                                                                                                  };

                                                                                                                                                                                                                                                                                                                                    acoes.append(curtirBotao, comentarioBotao, enviarBotao);

                                                                                                                                                                                                                                                                                                                                      const curtidas = document.createElement("p");
                                                                                                                                                                                                                                                                                                                                        curtidas.className = "likes";
                                                                                                                                                                                                                                                                                                                                          curtidas.textContent = "0 curtidas";

                                                                                                                                                                                                                                                                                                                                            const descricao = document.createElement("p");
                                                                                                                                                                                                                                                                                                                                              descricao.textContent = "keselly " + legenda;

                                                                                                                                                                                                                                                                                                                                                const comentarios = document.createElement("p");
                                                                                                                                                                                                                                                                                                                                                  comentarios.className = "comentario-resumo";
                                                                                                                                                                                                                                                                                                                                                    comentarios.textContent = "Comentários";

                                                                                                                                                                                                                                                                                                                                                      const caixa = document.createElement("div");
                                                                                                                                                                                                                                                                                                                                                        caixa.className = "comentario-box";

                                                                                                                                                                                                                                                                                                                                                          const campo = document.createElement("input");
                                                                                                                                                                                                                                                                                                                                                            campo.placeholder = "Adicione um comentário...";

                                                                                                                                                                                                                                                                                                                                                              const publicarComentario = document.createElement("button");
                                                                                                                                                                                                                                                                                                                                                                publicarComentario.textContent = "Publicar";
                                                                                                                                                                                                                                                                                                                                                                  publicarComentario.onclick = function() {
                                                                                                                                                                                                                                                                                                                                                                      comentar(this);
                                                                                                                                                                                                                                                                                                                                                                        };

                                                                                                                                                                                                                                                                                                                                                                          caixa.append(campo, publicarComentario);

                                                                                                                                                                                                                                                                                                                                                                            const data = document.createElement("small");
                                                                                                                                                                                                                                                                                                                                                                              data.textContent = "AGORA";

                                                                                                                                                                                                                                                                                                                                                                                post.append(
                                                                                                                                                                                                                                                                                                                                                                                    usuario, foto, acoes, curtidas,
                                                                                                                                                                                                                                                                                                                                                                                        descricao, comentarios, caixa, data
                                                                                                                                                                                                                                                                                                                                                                                          );

                                                                                                                                                                                                                                                                                                                                                                                            publicacoes.prepend(post);

                                                                                                                                                                                                                                                                                                                                                                                              const grade = document.getElementById("gradePerfil");
                                                                                                                                                                                                                                                                                                                                                                                                const miniatura = document.createElement("img");
                                                                                                                                                                                                                                                                                                                                                                                                  miniatura.src = fotoSelecionada;
                                                                                                                                                                                                                                                                                                                                                                                                    grade.prepend(miniatura);

                                                                                                                                                                                                                                                                                                                                                                                                      document.getElementById("totalPosts").textContent =
                                                                                                                                                                                                                                                                                                                                                                                                          Number(document.getElementById("totalPosts").textContent) + 1;

                                                                                                                                                                                                                                                                                                                                                                                                            fotoSelecionada = "";
                                                                                                                                                                                                                                                                                                                                                                                                              document.getElementById("fotoNova").value = "";
                                                                                                                                                                                                                                                                                                                                                                                                                document.getElementById("previa").src = "";
                                                                                                                                                                                                                                                                                                                                                                                                                  document.getElementById("legenda").value = "";

                                                                                                                                                                                                                                                                                                                                                                                                                    mostrarTela("inicio");
                                                                                                                                                                                                                                                                                                                                                                                                                      alert("Sua publicação foi adicionada!");
                                                                                                                                                                                                                                                                                                                                                                                                                      }

                                                                                                                                                                                                                                                                                                                                                                                                                      // EDITAR PERFIL
                                                                                                                                                                                                                                                                                                                                                                                                                      function editarPerfil() {
                                                                                                                                                                                                                                                                                                                                                                                                                        const nome = prompt("Digite seu nome:", "Keselly Passos Andrade");

                                                                                                                                                                                                                                                                                                                                                                                                                          if (nome && nome.trim()) {
                                                                                                                                                                                                                                                                                                                                                                                                                              document.querySelector("#perfil h3").textContent = nome.trim();
                                                                                                                                                                                                                                                                                                                                                                                                                                }

                                                                                                                                                                                                                                                                                                                                                                                                                                  const foto = prompt("Cole o endereço de uma foto para seu perfil (ou deixe vazio):");

                                                                                                                                                                                                                                                                                                                                                                                                                                    if (foto && foto.trim()) {
                                                                                                                                                                                                                                                                                                                                                                                                                                        document.getElementById("fotoPerfil").src = foto.trim();
                                                                                                                                                                                                                                                                                                                                                                                                                                          }
                                                                                                                                                                                                                                                                                                                                                                                                                                          }

                                                                                                                                                                                                                                                                                                                                                                                                                                          // PESQUISAR PESSOAS
                                                                                                                                                                                                                                                                                                                                                                                                                                          document.querySelector(".busca").addEventListener("input", function() {
                                                                                                                                                                                                                                                                                                                                                                                                                                            const pesquisa = this.value.toLowerCase();

                                                                                                                                                                                                                                                                                                                                                                                                                                              document.querySelectorAll(".explorar img").forEach((foto, indice) => {
                                                                                                                                                                                                                                                                                                                                                                                                                                                  foto.style.opacity = pesquisa ? "0.5" : "1";
                                                                                                                                                                                                                                                                                                                                                                                                                                                    });
                                                                                                                                                                                                                                                                                                                                                                                                                                                    });
                                                                                                                                                                                                                                                                                                                                                                                                                                                    