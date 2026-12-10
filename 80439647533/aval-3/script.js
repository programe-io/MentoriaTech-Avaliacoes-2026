
// Selecionar os elementos da página
const botoesCurtir = document.querySelectorAll(".curtir");
const botoesSeguir = document.querySelectorAll(".seguir");
const botaoStory = document.querySelector("#adicionar-story");

// Função para curtir uma publicação
botoesCurtir.forEach((botao) => {
    botao.addEventListener("click", () => {
            botao.classList.toggle("curtido");

                    if (botao.classList.contains("curtido")) {
                                botao.textContent = "❤️ Curtido";
                                        } else {
                                                    botao.textContent = "🤍 Curtir";
                                                            }
                                                                });
                                                                });

                                                                // Função para seguir usuários
                                                                botoesSeguir.forEach((botao) => {
                                                                    botao.addEventListener("click", () => {
                                                                            if (botao.textContent === "Seguir") {
                                                                                        botao.textContent = "Seguindo";
                                                                                                } else {
                                                                                                            botao.textContent = "Seguir";
                                                                                                                    }
                                                                                                                        });
                                                                                                                        });

                                                                                                                        // Adicionar novo story
                                                                                                                        if (botaoStory) {
                                                                                                                            botaoStory.addEventListener("click", () => {
                                                                                                                                    const nome = prompt("Digite o nome do usuário:");

                                                                                                                                            if (nome) {
                                                                                                                                                        const novoStory = document.createElement("div");

                                                                                                                                                                    novoStory.className = "flex flex-col items-center";
                                                                                                                                                                                novoStory.innerHTML = `
                                                                                                                                                                                                <div class="w-16 h-16 rounded-full
                                                                                                                                                                                                                bg-gradient-to-br from-pink-500
                                                                                                                                                                                                                                via-red-500 to-yellow-500 p-1">
                                                                                                                                                                                                                                                    <div class="w-full h-full rounded-full
                                                                                                                                                                                                                                                                        bg-white flex items-center justify-center">
                                                                                                                                                                                                                                                                                                👤
                                                                                                                                                                                                                                                                                                                    </div>
                                                                                                                                                                                                                                                                                                                                    </div>
                                                                                                                                                                                                                                                                                                                                                    <span class="text-xs mt-1">${nome}</span>
                                                                                                                                                                                                                                                                                                                                                                `;

                                                                                                                                                                                                                                                                                                                                                                            document.querySelector("#lista-stories")
                                                                                                                                                                                                                                                                                                                                                                                            .appendChild(novoStory);
                                                                                                                                                                                                                                                                                                                                                                                                    }
                                                                                                                                                                                                                                                                                                                                                                                                        });
                                                                                                                                                                                                                                                                                                                                                                                                        }
                                                                                                                                                                                                                                                                                                                                                                                                        