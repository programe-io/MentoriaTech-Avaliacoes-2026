
// Mensagem de boas-vindas
alert("Bem-vindo ao Meu Cantinho de Tecnologia!");

// Atualizar automaticamente o ano do rodapé
const rodape = document.querySelector("footer h2");

if (rodape) {
    rodape.innerHTML = rodape.innerHTML.replace("2026", new Date().getFullYear());
    }

    // Criar botão de voltar ao topo
    const botao = document.createElement("button");

    botao.textContent = "Voltar ao topo";

    botao.style.position = "fixed";
    botao.style.bottom = "20px";
    botao.style.right = "20px";
    botao.style.padding = "12px";
    botao.style.backgroundColor = "#1abc9c";
    botao.style.color = "white";
    botao.style.border = "none";
    botao.style.borderRadius = "8px";
    botao.style.cursor = "pointer";

    // Ação do botão
    botao.addEventListener("click", function() {
        window.scrollTo({
                top: 0,
                        behavior: "smooth"
                            });
                            });

                            // Adicionar botão à página
                            document.body.appendChild(botao);
                            