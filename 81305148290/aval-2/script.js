// Minha Rotina - JavaScript

// 1. Mensagem de boas-vindas quando abre a página
let hora = new Date().getHours();
let mensagem = "";

if (hora < 12) {
  mensagem = "Bom dia! Comece sua rotina com alegria!";
  } else if (hora < 18) {
    mensagem = "Boa tarde! Continue sua rotina!";
    } else {
      mensagem = "Boa noite! Hora de descansar!";
      }

      // 2. Mostra a mensagem no topo da página
      let titulo = document.querySelector("header p");
      if (titulo) {
        titulo.textContent = mensagem;
        }

        // 3. Quando clicar em uma parte da rotina, aparece um aviso
        let secoes = document.querySelectorAll("section");
        secoes.forEach(function(secao) {
          secao.addEventListener("click", function() {
              let nomeSecao = secao.querySelector("h2").textContent;
                  alert("Você clicou em: " + nomeSecao);
                    });
                    });

                    // 4. Mensagem no console
                    console.log("Minha Rotina carregada com sucesso!");
                    console.log(mensagem);