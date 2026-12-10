// Script interativo para demonstrar os conceitos da Aula 3.03 (Tailwind CSS)

// 1. Alterar largura e altura com classes utilitárias (w-*, h-*, size-*)
function definirDimensoes(elemento, { largura = null, altura = null, tamanhoIgual = null } = {}) {
  if (!elemento) return;

    // Remove classes anteriores de largura, altura e size
      removerClassesPorPrefixo(elemento, ["w-", "h-", "size-"]);

        if (tamanhoIgual) {
            // Ex.: "size-28" (112px de largura e altura no Tailwind)
                elemento.classList.add(tamanhoIgual);
                  } else {
                      if (largura) elemento.classList.add(largura); // Ex.: "w-28", "w-1/2", "w-full", "w-screen"
                          if (altura) elemento.classList.add(altura);   // Ex.: "h-32", "h-screen"
                            }
                            }

                            // 2. Ajustar margin (espaçamento externo) e padding (espaçamento interno)
                            function ajustarEspacamento(elemento, { margin = null, padding = null } = {}) {
                              if (!elemento) return;

                                if (margin) {
                                    removerClassesPorPrefixo(elemento, ["m-", "mt-", "mr-", "mb-", "ml-"]);
                                        elemento.classList.add(margin); // Ex.: "m-8" (32px)
                                          }

                                            if (padding) {
                                                removerClassesPorPrefixo(elemento, ["p-", "pt-", "pr-", "pb-", "pl-"]);
                                                    elemento.classList.add(padding); // Ex.: "p-6"
                                                      }
                                                      }

                                                      // 3. Alternar alinhamento com float (ex.: imagem dentro de um <article>)
                                                      function alternarFloat(elemento, direcao) {
                                                        if (!elemento) return;

                                                          const classesFloat = ["float-left", "float-right", "float-start", "float-end"];
                                                            elemento.classList.remove(...classesFloat);

                                                              if (classesFloat.includes(direcao)) {
                                                                  elemento.classList.add(direcao);
                                                                    }
                                                                    }

                                                                    // 4. Controlar position, deslocamentos (top, right, bottom, left) e z-index
                                                                    function configurarPosicionamento(elemento, {
                                                                      posicao = null, // "static", "relative", "absolute", "fixed", "sticky"
                                                                        top = null,     // Ex.: "top-0", "top-4"
                                                                          right = null,   // Ex.: "right-0", "right-2"
                                                                            bottom = null,  // Ex.: "bottom-0"
                                                                              left = null,    // Ex.: "left-0"
                                                                                zIndex = null   // Ex.: "z-10"
                                                                                } = {}) {
                                                                                  if (!elemento) return;

                                                                                    const posicoesValidas = ["static", "relative", "absolute", "fixed", "sticky"];
                                                                                      if (posicao && posicoesValidas.includes(posicao)) {
                                                                                          elemento.classList.remove(...posicoesValidas);
                                                                                              elemento.classList.add(posicao);
                                                                                                }

                                                                                                  if (top) {
                                                                                                      removerClassesPorPrefixo(elemento, ["top-"]);
                                                                                                          elemento.classList.add(top);
                                                                                                            }
                                                                                                              if (right) {
                                                                                                                  removerClassesPorPrefixo(elemento, ["right-"]);
                                                                                                                      elemento.classList.add(right);
                                                                                                                        }
                                                                                                                          if (bottom) {
                                                                                                                              removerClassesPorPrefixo(elemento, ["bottom-"]);
                                                                                                                                  elemento.classList.add(bottom);
                                                                                                                                    }
                                                                                                                                      if (left) {
                                                                                                                                          removerClassesPorPrefixo(elemento, ["left-"]);
                                                                                                                                              elemento.classList.add(left);
                                                                                                                                                }
                                                                                                                                                  if (zIndex) {
                                                                                                                                                      removerClassesPorPrefixo(elemento, ["z-"]);
                                                                                                                                                          elemento.classList.add(zIndex);
                                                                                                                                                            }
                                                                                                                                                            }

                                                                                                                                                            // Função auxiliar para limpar classes com determinados prefixos
                                                                                                                                                            function removerClassesPorPrefixo(elemento, prefixos) {
                                                                                                                                                              [...elemento.classList].forEach((classe) => {
                                                                                                                                                                  if (prefixos.some((prefixo) => classe.startsWith(prefixo))) {
                                                                                                                                                                        elemento.classList.remove(classe);
                                                                                                                                                                            }
                                                                                                                                                                              });
                                                                                                                                                                              }

                                                                                                                                                                              // --- Exemplos de uso ---
                                                                                                                                                                              const card = document.querySelector("#card-exemplo");
                                                                                                                                                                              const badgeNotificacao = document.querySelector("#badge-notificacao");
                                                                                                                                                                              const imagemArtigo = document.querySelector("#imagem-artigo");
                                                                                                                                                                              const menuTopo = document.querySelector("#menu-topo");

                                                                                                                                                                              // Quadrado size-28 com margem m-8 e padding p-4
                                                                                                                                                                              definirDimensoes(card, { tamanhoIgual: "size-28" });
                                                                                                                                                                              ajustarEspacamento(card, { margin: "m-8", padding: "p-4" });

                                                                                                                                                                              // Indicador de notificação (pai relative + filho absolute no canto superior direito)
                                                                                                                                                                              configurarPosicionamento(badgeNotificacao, {
                                                                                                                                                                                posicao: "absolute",
                                                                                                                                                                                  top: "top-0",
                                                                                                                                                                                    right: "right-0",
                                                                                                                                                                                      zIndex: "z-10"
                                                                                                                                                                                      });

                                                                                                                                                                                      // Imagem à direita do texto no <article>
                                                                                                                                                                                      alternarFloat(imagemArtigo, "float-right");

                                                                                                                                                                                      // Menu fixo no topo acima de outros elementos
                                                                                                                                                                                      configurarPosicionamento(menuTopo, {
                                                                                                                                                                                        posicao: "fixed",
                                                                                                                                                                                          top: "top-0",
                                                                                                                                                                                            left: "left-0",
                                                                                                                                                                                              zIndex: "z-10"
                                                                                                                                                                                              });
                                                                                                                                                                                              definirDimensoes(menuTopo, { largura: "w-full" });