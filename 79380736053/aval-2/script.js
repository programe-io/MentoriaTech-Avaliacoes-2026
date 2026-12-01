function curtir(botao) {
      botao.innerText = "Curtido! ❤️";
        botao.style.background = "#ff2d55";
          alert("Valeu por curtir! - Jonathan W.");
          }

          // Deixa o menu com efeito ao rolar
          window.onscroll = function() {
            let nav = document.querySelector("nav");
              if (window.scrollY > 50) {
                  nav.style.background = "#021a2e";
                    } else {
                        nav.style.background = "#04233e";
                          }
                          }
}