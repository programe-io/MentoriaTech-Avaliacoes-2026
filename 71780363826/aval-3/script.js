javascript
let contador = 0;

const valorEl = document.querySelector("#valor");
const btnDiminuir = document.querySelector("#diminuir");
const btnAumentar = document.querySelector("#aumentar");
const btnResetar = document.querySelector("#resetar");

function atualizarTela() {
  valorEl.textContent = contador;
    valorEl.style.color = contador > 0 ? "#15803d" : contador < 0 ? "#b91c1c" : "#111827";
    }

    btnAumentar.addEventListener("click", () => {
      contador += 1;
        atualizarTela();
        });

        btnDiminuir.addEventListener("click", () => {
          contador -= 1;
            atualizarTela();
            });

            btnResetar.addEventListener("click", () => {
              contador = 0;
                atualizarTela();
                });