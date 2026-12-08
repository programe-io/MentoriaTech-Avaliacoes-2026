// Curtir
document.addEventListener("click", function(e) {
  if (e.target.classList.contains("like")) {
      let span = e.target.querySelector("span");
          let num = parseInt(span.innerText);
              if (e.target.classList.contains("curtido")) {
                    span.innerText = num - 1;
                          e.target.classList.remove("curtido");
                              } else {
                                    span.innerText = num + 1;
                                          e.target.classList.add("curtido");
                                              }
                                                }
                                                });

                                                // Comentar com Enter
                                                document.addEventListener("keypress", function(e) {
                                                  if (e.key === "Enter" && e.target.classList.contains("inputComentario")) {
                                                      let texto = e.target.value;
                                                          if (texto.trim() === "") return;
                                                              let div = e.target.parentElement.querySelector(".comentarios");
                                                                  let p = document.createElement("p");
                                                                      p.innerText = "Você: " + texto;
                                                                          div.appendChild(p);
                                                                              e.target.value = "";
                                                                                }
                                                                                });

                                                                                // Criar novo post
                                                                                document.getElementById("btnPostar").addEventListener("click", function() {
                                                                                  let texto = document.getElementById("novoTexto").value;
                                                                                    if (texto.trim() === "") return;

                                                                                      let feed = document.getElementById("feed");
                                                                                        let novo = document.createElement("div");
                                                                                          novo.className = "card post";
                                                                                            novo.innerHTML = `
                                                                                                <div class="topo">
                                                                                                      <img src="https://i.pravatar.cc/50?img=47" class="avatar">
                                                                                                            <div><strong>[SEU NOME]</strong><span>Agora</span></div>
                                                                                                                </div>
                                                                                                                    <p class="texto">${texto}</p>
                                                                                                                        <div class="acoes">
                                                                                                                              <button class="like">❤️ <span>0</span></button>
                                                                                                                                    <button class="btnComentar">💬 Comentar</button>
                                                                                                                                          <button>↗ Compartilhar</button>
                                                                                                                                              </div>
                                                                                                                                                  <div class="comentarios"></div>
                                                                                                                                                      <input type="text" class="inputComentario" placeholder="Escreva um comentário...">
                                                                                                                                                        `;
                                                                                                                                                          feed.prepend(novo);
                                                                                                                                                            document.getElementById("novoTexto").value = "";
                                                                                                                                                            });i