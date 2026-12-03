javascript
// Aguarda o HTML carregar completamente antes de rodar o script
document.addEventListener("DOMContentLoaded", () => {
  // 1. Seleciona os elementos da página
    const botaoPrincipal = document.querySelector(".btn");
      const tituloHeader = document.querySelector("header h1");
        const card = document.querySelector(".card");

          // Variável para contar interações
            let cliques = 0;

              // 2. Adiciona evento de clique no botão principal
                if (botaoPrincipal) {
                    botaoPrincipal.addEventListener("click", (evento) => {
                          evento.preventDefault(); // Evita que a página recarregue se for um link <a>
                                cliques++;

                                      // Altera o texto do botão conforme os cliques
                                            botaoPrincipal.textContent = `Clicado ${cliques}x!`;

                                                  // Cria ou atualiza uma mensagem dinâmica dentro do card
                                                        let mensagem = document.querySelector("#mensagem-dinamica");
                                                              if (!mensagem) {
                                                                      mensagem = document.createElement("p");
                                                                              mensagem.id = "mensagem-dinamica";
                                                                                      mensagem.style.marginTop = "12px";
                                                                                              mensagem.style.fontWeight = "bold";
                                                                                                      mensagem.style.color = "#2563eb";
                                                                                                              card.appendChild(mensagem);
                                                                                                                    }

                                                                                                                          mensagem.textContent = `Você interagiu com o projeto ${cliques} vez(es)!`;
                                                                                                                              });
                                                                                                                                }

                                                                                                                                  // 3. Cria dinamicamente um botão para alternar Modo Escuro (Dark Mode)
                                                                                                                                    const botaoTema = document.createElement("button");
                                                                                                                                      botaoTema.textContent = "Alternar Tema";
                                                                                                                                        botaoTema.className = "btn";
                                                                                                                                          botaoTema.style.marginLeft = "10px";
                                                                                                                                            botaoTema.style.border = "none";
                                                                                                                                              botaoTema.style.cursor = "pointer";
                                                                                                                                                botaoTema.style.backgroundColor = "#475569";

                                                                                                                                                  // Insere o botão de tema logo após o botão principal
                                                                                                                                                    if (botaoPrincipal && botaoPrincipal.parentNode) {
                                                                                                                                                        botaoPrincipal.parentNode.appendChild(botaoTema);
                                                                                                                                                          }

                                                                                                                                                            // Lógica do Modo Escuro
                                                                                                                                                              let modoEscuro = false;
                                                                                                                                                                botaoTema.addEventListener("click", () => {
                                                                                                                                                                    modoEscuro = !modoEscuro;

                                                                                                                                                                        if (modoEscuro) {
                                                                                                                                                                              document.body.style.backgroundColor = "#0f172a";
                                                                                                                                                                                    document.body.style.color = "#f8fafc";
                                                                                                                                                                                          if (card) {
                                                                                                                                                                                                  card.style.backgroundColor = "#1e293b";
                                                                                                                                                                                                          card.querySelector("h2").style.color = "#f8fafc";
                                                                                                                                                                                                                }
                                                                                                                                                                                                                      botaoTema.textContent = "Modo Claro";
                                                                                                                                                                                                                          } else {
                                                                                                                                                                                                                                document.body.style.backgroundColor = "#f4f6f9";
                                                                                                                                                                                                                                      document.body.style.color = "#222222";
                                                                                                                                                                                                                                            if (card) {
                                                                                                                                                                                                                                                    card.style.backgroundColor = "#ffffff";
                                                                                                                                                                                                                                                            card.querySelector("h2").style.color = "#0f172a";
                                                                                                                                                                                                                                                                  }
                                                                                                                                                                                                                                                                        botaoTema.textContent = "Modo Escuro";
                                                                                                                                                                                                                                                                            }
                                                                                                                                                                                                                                                                              });

                                                                                                                                                                                                                                                                                // 4. Saudação automática no console para testes
                                                                                                                                                                                                                                                                                  console.log("JavaScript carregado com sucesso no projeto:", tituloHeader?.textContent);
                                                                                                                                                                                                                                                                                  });