
function curtir(botao) {
  const post = botao.closest(".post");
    const likes = post.querySelector(".likes");

      botao.classList.toggle("liked");

        if (botao.classList.contains("liked")) {
            botao.innerHTML = "♥";
                likes.innerText = "1 curtida";
                  } else {
                      botao.innerHTML = "♡";
                          likes.innerText = "0 curtidas";
                            }
                            }

                            function comentar(botao) {
                              const post = botao.closest(".post");
                                const comentarios = post.querySelector(".comments");

                                  const texto = prompt("Digite seu comentário:");

                                    if (texto && texto.trim()) {
                                        const novo = document.createElement("p");
                                            novo.textContent = "Você: " + texto;
                                                comentarios.appendChild(novo);
                                                  }
                                                  }

                                                  function compartilhar() {
                                                    alert("Publicação compartilhada! 📲");
                                                    }

                                                    function mostrarNotificacao() {
                                                      alert("Você não tem novas notificações! ❤️");
                                                      }

                                                      function novoPost() {
                                                        const legenda = prompt("Qual será a legenda da publicação?");

                                                          if (legenda && legenda.trim()) {
                                                              alert("Sua publicação foi preparada: " + legenda);
                                                                }
                                                                }

                                                                function perfil() {
                                                                  alert("Bem-vindo ao seu perfil ADL! 👤");
                                                                  }
                                                                  