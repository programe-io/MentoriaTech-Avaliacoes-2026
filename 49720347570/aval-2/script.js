// Banco de dados das motos
const motos = [
  {
      id: 1,
          nome: "SuperSport 1000RR",
              categoria: "esportiva",
                  icone: "🏍️",
                      velocidade: 299,
                          potencia: 205,
                              conforto: 40,
                                  rpmMax: 14500,
                                      ronco: "VRUUUUUUUUUUM! POP-POP! (Corte de giro agudo de 4 cilindros)",
                                          descricao: "Projetada para pistas e curvas de alta velocidade, com aerodinâmica agressiva e posição de pilotagem inclinada.",
                                              curiosidade: "A velocidade máxima de 299 km/h é limitada eletronicamente por um acordo histórico entre fabricantes desde o ano 2000."
                                                },
                                                  {
                                                      id: 2,
                                                          nome: "Iron Thunder 1200",
                                                              categoria: "custom",
                                                                  icone: "🛣️",
                                                                      velocidade: 185,
                                                                          potencia: 68,
                                                                              conforto: 85,
                                                                                  rpmMax: 6000,
                                                                                      ronco: "POTATO-POTATO-POTATO... BLAM! (Grave e pulsante em V2)",
                                                                                          descricao: "Focada em estilo clássico, torque em baixa rotação e viagens tranquilas pelas estradas com muito cromado.",
                                                                                              curiosidade: "O som característico 'potato-potato' vem do intervalo irregular de explosão dos cilindros em V a 45 graus."
                                                                                                },
                                                                                                  {
                                                                                                      id: 3,
                                                                                                          nome: "Nomad Adventure 1250",
                                                                                                              categoria: "trail",
                                                                                                                  icone: "🏔️",
                                                                                                                      velocidade: 220,
                                                                                                                          potencia: 136,
                                                                                                                              conforto: 98,
                                                                                                                                  rpmMax: 9000,
                                                                                                                                      ronco: "BRAAAAAP-BRAAAP! (Encorpado e pronto para terra ou asfalto)",
                                                                                                                                          descricao: "A rainha das longas viagens. Encara asfalto perfeito, buracos e estradas de terra sem perder o conforto.",
                                                                                                                                              curiosidade: "Muitas motos Big Trail usam motor Boxer (cilindros opostos), o que ajuda a baixar o centro de gravidade da moto."
                                                                                                                                                },
                                                                                                                                                  {
                                                                                                                                                      id: 4,
                                                                                                                                                          nome: "Street Fighter 900",
                                                                                                                                                              categoria: "naked",
                                                                                                                                                                  icone: "⚡",
                                                                                                                                                                      velocidade: 245,
                                                                                                                                                                          potencia: 125,
                                                                                                                                                                              conforto: 70,
                                                                                                                                                                                  rpmMax: 11500,
                                                                                                                                                                                      ronco: "WAAAAAH-BAP-BAP! (Ágil, seco e nervoso no trânsito)",
                                                                                                                                                                                          descricao: "Sem carenagens, leve e ágil. Une o motor forte das esportivas com um guidão alto perfeito para a cidade.",
                                                                                                                                                                                              curiosidade: "O termo 'Naked' (pelada) surgiu porque os pilotos retiravam as carenagens quebradas de motos esportivas após quedas."
                                                                                                                                                                                                }
                                                                                                                                                                                                ];

                                                                                                                                                                                                // Elementos do DOM
                                                                                                                                                                                                const catalogoEl = document.getElementById("catalogo-motos");
                                                                                                                                                                                                const painelGaragem = document.getElementById("garagem-ativa");
                                                                                                                                                                                                const botoesFiltro = document.querySelectorAll(".btn-filtro");

                                                                                                                                                                                                // Variáveis do simulador
                                                                                                                                                                                                let motoAtual = null;
                                                                                                                                                                                                let rpmAtual = 1200;
                                                                                                                                                                                                let intervaloAceleracao = null;
                                                                                                                                                                                                let audioCtx = null;

                                                                                                                                                                                                // Renderiza os cards na tela
                                                                                                                                                                                                function renderizarMotos(filtro = "todas") {
                                                                                                                                                                                                  catalogoEl.innerHTML = "";

                                                                                                                                                                                                    const filtradas = filtro === "todas" 
                                                                                                                                                                                                        ? motos 
                                                                                                                                                                                                            : motos.filter(m => m.categoria === filtro);

                                                                                                                                                                                                              filtradas.forEach(moto => {
                                                                                                                                                                                                                  const card = document.createElement("div");
                                                                                                                                                                                                                      card.className = `card-moto ${motoAtual && motoAtual.id === moto.id ? "selecionada" : ""}`;
                                                                                                                                                                                                                          card.innerHTML = `
                                                                                                                                                                                                                                <div>
                                                                                                                                                                                                                                        <div class="card-emoji">${moto.icone}</div>
                                                                                                                                                                                                                                                <small>${moto.categoria}</small>
                                                                                                                                                                                                                                                        <h3>${moto.nome}</h3>
                                                                                                                                                                                                                                                              </div>
                                                                                                                                                                                                                                                                    <p style="color: #a1a1aa; font-size: 0.8
                                                                                                                                                                                                                                                                    