// Cria os elementos na página caso o campo HTML esteja vazio
const container = document.createElement("div");
container.style.fontFamily = "sans-serif";
container.style.textAlign = "center";
container.style.padding = "24px";

const titulo = document.createElement("h2");
titulo.textContent = "Contador simples";

const valorTexto = document.createElement("p");
valorTexto.style.fontSize = "24px";
valorTexto.style.fontWeight = "bold";

const botaoIncrementar = document.createElement("button");
botaoIncrementar.textContent = "Somar +1";
botaoIncrementar.style.padding = "8px 16px";
botaoIncrementar.style.marginRight = "8px";
botaoIncrementar.style.cursor = "pointer";

const botaoLimpar = document.createElement("button");
botaoLimpar.textContent = "Limpar";
botaoLimpar.style.padding = "8px 16px";
botaoLimpar.style.cursor = "pointer";

let contador = 0;

function atualizarTela() {
  valorTexto.textContent = `Valor atual: ${contador}`;
  }

  botaoIncrementar.addEventListener("click", () => {
    contador += 1;
      atualizarTela();
      });

      botaoLimpar.addEventListener("click", () => {
        contador = 0;
          atualizarTela();
          });

          atualizarTela();
          container.append(titulo, valorTexto, botaoIncrementar, botaoLimpar);
          document.body.appendChild(container);
          