// Lista de postagens do blog
const postagens = [
    {
            titulo: "Análise: Os Melhores RPGs do Ano",
                    descricao: "Confira nossa lista completa com os jogos que marcaram a temporada."
                        },
                            {
                                    titulo: "Dicas para Melhorar seu FPS",
                                            descricao: "Aprenda a configurar seu setup para ganhar mais desempenho nas partidas."
                                                },
                                                    {
                                                            titulo: "Novidades da Próxima Atualização",
                                                                    descricao: "Veja tudo o que vai mudar no patch desta semana."
                                                                        }
                                                                        ];

                                                                        // Renderiza os cards na tela
                                                                        const listaPosts = document.getElementById("lista-posts");

                                                                        postagens.forEach(post => {
                                                                            const card = document.createElement("div");
                                                                                card.classList.add("card");

                                                                                    card.innerHTML = `
                                                                                            <h3>${post.titulo}</h3>
                                                                                                    <p>${post.descricao}</p>
                                                                                                        `;

                                                                                                            listaPosts.appendChild(card);
                                                                                                            });

                                                                                                            // Interação do botão de inscrição
                                                                                                            const btnInscrever = document.getElementById("btn-inscrever");

                                                                                                            btnInscrever.addEventListener("click", () => {
                                                                                                                if (btnInscrever.innerText === "Inscrever-se") {
                                                                                                                        btnInscrever.innerText = "Inscrito ✓";
                                                                                                                                btnInscrever.style.backgroundColor = "#323238";
                                                                                                                                    } else {
                                                                                                                                            btnInscrever.innerText = "Inscrever-se";
                                                                                                                                                    btnInscrever.style.backgroundColor = "#00875f";
                                                                                                                                                        }
                                                                                                                                                        });