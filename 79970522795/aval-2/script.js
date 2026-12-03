
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Instagram Fake</title>

<style>
body {
  background: #fafafa;
    font-family: Arial;
      margin: 0;
      }

      header {
        background: white;
          padding: 18px;
            text-align: center;
              font-size: 27px;
                font-weight: bold;
                  border-bottom: 1px solid #ddd;
                  }

                  .container {
                    max-width: 450px;
                      margin: auto;
                      }

                      .perfil {
                        display: flex;
                          align-items: center;
                            padding: 20px;
                              gap: 20px;
                              }

                              .foto {
                                width: 85px;
                                  height: 85px;
                                    border-radius: 50%;
                                      background: linear-gradient(45deg, purple, pink);
                                        display: flex;
                                          align-items: center;
                                            justify-content: center;
                                              color: white;
                                                font-size: 30px;
                                                }

                                                button {
                                                  padding: 8px 15px;
                                                    border: none;
                                                      background: #0095f6;
                                                        color: white;
                                                          border-radius: 6px;
                                                            cursor: pointer;
                                                            }

                                                            .post {
                                                              background: white;
                                                                margin-top: 20px;
                                                                  border: 1px solid #ddd;
                                                                  }

                                                                  .post img {
                                                                    width: 100%;
                                                                      height: 300px;
                                                                        object-fit: cover;
                                                                        }

                                                                        .acoes {
                                                                          padding: 12px;
                                                                          }

                                                                          .acoes button {
                                                                            background: transparent;
                                                                              color: black;
                                                                                font-size: 22px;
                                                                                  padding: 5px;
                                                                                  }

                                                                                  </style>
                                                                                  </head>

                                                                                  <body>

                                                                                  <header>Instagram</header>

                                                                                  <div class="container">

                                                                                  <div class="perfil">
                                                                                    <div class="foto">A</div>

                                                                                      <div>
                                                                                          <h3 id="usuario">@alany_fake</h3>
                                                                                              <p>12 publicações | 350 seguidores</p>
                                                                                                  <button onclick="seguir()">Seguir</button>
                                                                                                    </div>
                                                                                                    </div>

                                                                                                    <div style="padding:15px">
                                                                                                      <strong>Alany Miranda</strong>
                                                                                                        <p>✨ Vivendo momentos especiais 💜</p>
                                                                                                        </div>

                                                                                                        <div id="publicacoes"></div>

                                                                                                        </div>

                                                                                                        <script>

                                                                                                        let posts = [
                                                                                                          {
                                                                                                              imagem: "https://picsum.photos/500/400?random=1",
                                                                                                                  legenda: "Momentos especiais! 💜",
                                                                                                                      curtidas: 120
                                                                                                                        },
                                                                                                                          {
                                                                                                                              imagem: "https://picsum.photos/500/400?random=2",
                                                                                                                                  legenda: "A vida é feita de momentos ✨",
                                                                                                                                      curtidas: 85
                                                                                                                                        },
                                                                                                                                          {
                                                                                                                                              imagem: "https://picsum.photos/500/400?random=3",
                                                                                                                                                  legenda: "Seja feliz! ❤️",
                                                                                                                                                      curtidas: 210
                                                                                                                                                        }
                                                                                                                                                        ];

                                                                                                                                                        function mostrarPosts() {
                                                                                                                                                          let area = document.getElementById("publicacoes");

                                                                                                                                                            area.innerHTML = "";

                                                                                                                                                              posts.forEach((post, indice) => {
                                                                                                                                                                  area.innerHTML += `
                                                                                                                                                                        <div class="post">
                                                                                                                                                                                <div style="padding:12px">
                                                                                                                                                                                          <strong>@alany_fake</strong>
                                                                                                                                                                                                  </div>

                                                                                                                                                                                                          <img src="${post.imagem}">

                                                                                                                                                                                                                  <div class="acoes">
                                                                                                                                                                                                                            <button onclick="curtir(${indice})">
                                                                                                                                                                                                                                        ❤️
                                                                                                                                                                                                                                                  </button>

                                                                                                                                                                                                                                                            <button onclick="comentar(${indice})">
                                                                                                                                                                                                                                                                        💬
                                                                                                                                                                                                                                                                                  </button>

                                                                                                                                                                                                                                                                                            <p>
                                                                                                                                                                                                                                                                                                        <strong>${post.curtidas} curtidas</strong>
                                                                                                                                                                                                                                                                                                                  </p>

                                                                                                                                                                                                                                                                                                                            <p>
                                                                                                                                                                                                                                                                                                                                        <strong>@alany_fake</strong>
                                                                                                                                                                                                                                                                                                                                                    ${post.legenda}
                                                                                                                                                                                                                                                                                                                                                              </p>
                                                                                                                                                                                                                                                                                                                                                                      </div>
                                                                                                                                                                                                                                                                                                                                                                            </div>
                                                                                                                                                                                                                                                                                                                                                                                `;
                                                                                                                                                                                                                                                                                                                                                                                  });
                                                                                                                                                                                                                                                                                                                                                                                  }

                                                                                                                                                                                                                                                                                                                                                                                  function curtir(indice) {
                                                                                                                                                                                                                                                                                                                                                                                    posts[indice].curtidas++;
                                                                                                                                                                                                                                                                                                                                                                                      mostrarPosts();
                                                                                                                                                                                                                                                                                                                                                                                      }

                                                                                                                                                                                                                                                                                                                                                                                      function comentar(indice) {
                                                                                                                                                                                                                                                                                                                                                                                        let comentario = prompt("Digite seu comentário:");

                                                                                                                                                                                                                                                                                                                                                                                          if (comentario) {
                                                                                                                                                                                                                                                                                                                                                                                              alert("Comentário fictício: " + comentario);
                                                                                                                                                                                                                                                                                                                                                                                                }
                                                                                                                                                                                                                                                                                                                                                                                                }

                                                                                                                                                                                                                                                                                                                                                                                                function seguir() {
                                                                                                                                                                                                                                                                                                                                                                                                  alert("Você começou a seguir @alany_fake!");
                                                                                                                                                                                                                                                                                                                                                                                                  }

                                                                                                                                                                                                                                                                                                                                                                                                  mostrarPosts();

                                                                                                                                                                                                                                                                                                                                                                                                  </script>

                                                                                                                                                                                                                                                                                                                                                                                                  </body>
                                                                                                                                                                                                                                                                                                                                                                                                  </html>
                                                                                                                                                                                                                                                                                                                                                                                                  