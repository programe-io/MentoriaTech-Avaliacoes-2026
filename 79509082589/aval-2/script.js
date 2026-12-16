// Abre e fecha o menu de navegação em telas pequenas.
const botaoMenu = document.querySelector(".menu-toggle");
const linksMenu = document.querySelector(".menu-links");

if (botaoMenu && linksMenu) {
  botaoMenu.addEventListener("click", () => {
      const menuAberto = linksMenu.classList.toggle("aberto");
          botaoMenu.setAttribute("aria-expanded", String(menuAberto));
            });

              // Fecha o menu depois que um link for selecionado.
                linksMenu.querySelectorAll("a").forEach((link) => {
                    link.addEventListener("click", () => {
                          linksMenu.classList.remove("aberto");
                                botaoMenu.setAttribute("aria-expanded", "false");
                                    });
                                      });
                                      }

                                      // Atualiza automaticamente o ano exibido no rodapé.
                                      const campoAno = document.querySelector("#ano-atual");
                                      if (campoAno) {
                                        campoAno.textContent = new Date().getFullYear();
                                        }
                                        :root {
                                          --azul: #173b67;
                                            --azul-claro: #eaf2fb;
                                              --dourado: #e4ad38;
                                                --texto: #243247;
                                                  --fundo: #f5f7fa;
                                                    --branco: #fff;
                                                    }

                                                    * { box-sizing: border-box; }

                                                    html { scroll-behavior: smooth; }

                                                    body {
                                                      margin: 0;
                                                        font-family: Arial, Helvetica, sans-serif;
                                                          line-height: 1.65;
                                                            color: var(--texto);
                                                              background: var(--fundo);
                                                              }

                                                              header {
                                                                color: var(--branco);
                                                                  background: linear-gradient(125deg, #12345b, #27639a);
                                                                    padding: 42px 20px 34px;
                                                                      text-align: center;
                                                                        border-bottom: 6px solid var(--dourado);
                                                                        }

                                                                        header .selo {
                                                                          display: inline-block;
                                                                            border: 1px solid rgba(255,255,255,.65);
                                                                              border-radius: 30px;
                                                                                padding: 5px 13px;
                                                                                  font-size: .85rem;
                                                                                    letter-spacing: .04em;
                                                                                      margin-bottom: 12px;
                                                                                      }

                                                                                      header h1 { margin: 0; font-size: clamp(2rem, 5vw, 3.2rem); }
                                                                                      header p { margin: 8px auto 0; max-width: 680px; }

                                                                                      .navegacao {
                                                                                        background: var(--branco);
                                                                                          padding: 13px 16px;
                                                                                            box-shadow: 0 2px 10px rgba(20,40,70,.08);
                                                                                              position: sticky;
                                                                                                top: 0;
                                                                                                  z-index: 5;
                                                                                                  }

                                                                                                  .menu-links {
                                                                                                    display: flex;
                                                                                                      justify-content: center;
                                                                                                        flex-wrap: wrap;
                                                                                                          gap: 8px 24px;
                                                                                                          }

                                                                                                          .menu-links a {
                                                                                                            color: var(--azul);
                                                                                                              text-decoration: none;
                                                                                                                font-weight: bold;
                                                                                                                }

                                                                                                                .menu-links a:hover { color: #a56d00; }

                                                                                                                .menu-toggle {
                                                                                                                  display: none;
                                                                                                                    border: 0;
                                                                                                                      background: var(--azul);
                                                                                                                        color: white;
                                                                                                                          border-radius: 6px;
                                                                                                                            padding: 9px 13px;
                                                                                                                              font-weight: bold;
                                                                                                                                cursor: pointer;
                                                                                                                                }

                                                                                                                                .container { width: min(1080px, 92%); margin: 30px auto; }

                                                                                                                                .boas-vindas, article, .painel {
                                                                                                                                  background: var(--branco);
                                                                                                                                    border-radius: 14px;
                                                                                                                                      padding: 26px;
                                                                                                                                        box-shadow: 0 4px 16px rgba(20,40,70,.06);
                                                                                                                                        }

                                                                                                                                        .boas-vindas { border-left: 5px solid var(--dourado); }

                                                                                                                                        section { scroll-margin-top: 85px; }
                                                                                                                                        section + section { margin-top: 30px; }

                                                                                                                                        h2 { color: var(--azul); margin-top: 0; }
                                                                                                                                        article h3, .linha-do-tempo h3 { color: var(--azul); margin: 4px 0 8px; }

                                                                                                                                        .grade {
                                                                                                                                          display: grid;
                                                                                                                                            grid-template-columns: repeat(2, minmax(0, 1fr));
                                                                                                                                              gap: 20px;
                                                                                                                                                margin-top: 18px;
                                                                                                                                                }

                                                                                                                                                .categoria {
                                                                                                                                                  color: #815900;
                                                                                                                                                    background: #fff4d8;
                                                                                                                                                      display: inline-block;
                                                                                                                                                        border-radius: 20px;
                                                                                                                                                          padding: 3px 10px;
                                                                                                                                                            font-size: .78rem;
                                                                                                                                                              font-weight: bold;
                                                                                                                                                              }

                                                                                                                                                              .data { color: #5c6b7d; font-size: .9rem; font-weight: bold; }

                                                                                                                                                              .linha-do-tempo {
                                                                                                                                                                border-left: 3px solid var(--dourado);
                                                                                                                                                                  padding-left: 18px;
                                                                                                                                                                    margin-left: 7px;
                                                                                                                                                                    }

                                                                                                                                                                    .linha-do-tempo p { margin: 8px 0 18px; }

                                                                                                                                                                    footer {
                                                                                                                                                                      margin-top: 45px;
                                                                                                                                                                        background: #102d4e;
                                                                                                                                                                          color: var(--branco);
                                                                                                                                                                            text-align: center;
                                                                                                                                                                              padding: 25px 18px;
                                                                                                                                                                              }

                                                                                                                                                                              footer p { margin: 5px; }

                                                                                                                                                                              @media (max-width: 700px) {
                                                                                                                                                                                .grade { grid-template-columns: 1fr; }
                                                                                                                                                                                  .navegacao { position: static; }
                                                                                                                                                                                    .menu-toggle { display: block; margin: 0 auto; }
                                                                                                                                                                                      .menu-links {
                                                                                                                                                                                          display: none;
                                                                                                                                                                                              flex-direction: column;
                                                                                                                                                                                                  align-items: center;
                                                                                                                                                                                                      padding-top: 12px;
                                                                                                                                                                                                        }
                                                                                                                                                                                                          .menu-links.aberto { display: flex; }
                                                                                                                                                                                                            .container { width: 94%; }
                                                                                                                                                                                                            }
                                                                                                                                                                                                            