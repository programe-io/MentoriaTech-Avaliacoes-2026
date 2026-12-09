
alert("Bem-vindo ao Café & Prosa!");

const produtos = document.querySelectorAll(".produto");

produtos.forEach(produto => {
    produto.addEventListener("click", () => {
            const nome = produto.querySelector("h3").textContent;
                    alert("Você escolheu: " + nome);
                        });
                        });
                        