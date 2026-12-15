const formPublicacao = document.getElementById("form-publicacao");
const feed = document.getElementById("feed");

// Adicionar nova postagem
formPublicacao.addEventListener("submit", (event) => {
  event.preventDefault();

    const nome = document.getElementById("nome").value.trim();
      const mensagem = document.getElementById("mensagem").value.trim();
        const imagem = document.getElementById("imagem").value.trim();

          const artigo = document.createElement("article");
            artigo.className = "card post";

              artigo.innerHTML = `
                  <div class="post-cabecalho">
                        <strong>${nome}</strong>
                              <span>• agora mesmo</span>
                                  </div>
                                      <p>${mensagem}</p>
                                          ${imagem ? `<img src="${imagem}" alt="Imagem da publicação" />` : ""}
                                              <div class="post-acoes">
                                                    <button type="button" class="btn-acao btn-curtir">Curtir (<span>0</span>)</button>
                                                          <button type="button" class="btn-acao btn-comentar">Comentar</button>
                                                              </div>
                                                                `;

                                                                  feed.prepend(artigo);
                                                                    formPublicacao.reset();
                                                                    });

                                                                    // Curtir e Comentar nas postagens
                                                                    feed.addEventListener("click", (event) => {
                                                                      if (event.target.closest(".btn-curtir")) {
                                                                          const botao = event.target.closest(".btn-curtir");
                                                                              const contador = botao.querySelector("span");
                                                                                  let curtidas = Number(contador.textContent);

                                                                                      botao.classList.toggle("ativo");
                                                                                          contador.textContent = botao.classList.contains("ativo") ? curtidas + 1 : curtidas - 1;
                                                                                            }

                                                                                              if (event.target.closest(".btn-comentar")) {
                                                                                                  const textoComentario = prompt("Escreva seu comentário:");
                                                                                                      if (textoComentario && textoComentario.trim() !== "") {
                                                                                                            alert(`Comentário registrado: ${textoComentario}`);
                                                                                                                }
                                                                                                                  }
                                                                                                                  });
                                                                                                                  