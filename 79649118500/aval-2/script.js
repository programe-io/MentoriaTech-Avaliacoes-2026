// Cria um título e um botão na página
document.body.innerHTML = `
  <h2 style="font-family: sans-serif;">Olá, mundo! 🚀</h2>
    <button id="btn" style="padding: 10px 20px; font-size: 16px; cursor: pointer;">
        Clica aqui
          </button>
            <p id="contador" style="font-family: sans-serif;">Cliques: 0</p>
            `;

            let cliques = 0;
            const botao = document.getElementById("btn");
            const texto = document.getElementById("contador");

            // Conta os cliques no botão
            botao.addEventListener("click", () => {
              cliques++;
                texto.textContent = "Cliques: " + cliques;
                });
                