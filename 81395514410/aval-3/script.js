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
                                                  if (e.target.classList.contains("salvar")) {
                                                      e.target.innerText = e.target.innerText === "🔖" ? "✅" : "🔖";
                                                        }
                                                        });

                                                        // Comentar
                                                        document.addEventListener("keypress", function(e) {
                                                          if (e.key === "Enter" && e.target.classList.contains("inputComentario")) {
                                                              let texto = e.target.value;
                                                                  if (texto.trim() === "") return;
                                                                      let div = e.target.parentElement.querySelector(".comentarios");
                                                                          let p = document.createElement("p");
                                                                              p.innerHTML = "<strong>você</strong> " + texto;
                                                                                  div.appendChild(p);
                                                                                      e.target.value = "";
                                                                                        }
                                                                                        });

                                                                                        // Publicar novo post
                                                                                        document.getElementById("btnPostar").addEventListener("click", function() {
                                                                                          let legenda = document.getElementById("legenda").value;
                                                                                            if (legenda.trim() === "") return;
                                                                                              let feed = document.getElementById("feed");
                                                                                                let foto = Math.floor(Math.random() * 100);
                                                                                                  let novo = document.createElement("div");
                                                                                                    novo.className = "post";
                                                                                                      novo.innerHTML = `
                                                                                                          <div class="topo-post">
                                                                                                                <img src="https://i.pravatar.cc/40?img=47" class="avatar">
                                                                                                                      <div><strong>[SEU NOME]</strong><span>agora</span></div>
                                                                                                                            <b class="pontos">...</b>
                                                                                                                                </div>
                                                                                                                                    <img src="https://picsum.photos/500/500?random=${foto}" class="foto-post">
                                                                                                                                        <div class="acoes">
                                                                                                                                              <button class="like">❤️ <span>0</span></button>
                                                                                                                                                    <button>💬 <span>0</span></button>
                                                                                                                                                          <button>↗</button>
                                                                                                                                                                <button class="salvar">🔖</button>
                                                                                                                                                                    </div>
                                                                                                                                                                        <p class="legenda"><strong>[SEU NOME]</strong> ${legenda}</p>
                                                                                                                                                                            <div class="comentarios"></div>
                                                                                                                                                                                <input type="text" class="inputComentario" placeholder="Adicione um comentário...">
                                                                                                                                                                                  `;
                                                                                                                                                                                    feed.prepend(novo);
                                                                                                                                                                                      document.getElementById("legenda").value = "";
                                                                                                                                                                                      });

                                                                                                                                                                                      // Clicar no story
                                                                                                                                                                                      document.getElementById("btnStory").addEventListener("click", function() {
                                                                                                                                                                                        alert("Story criado! 📸");
                                                                                                                                                                                        });