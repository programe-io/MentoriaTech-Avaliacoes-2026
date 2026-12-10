// Seleciona os elementos do HTML
const textoContador = document.getElementById('contador');
const botaoContar = document.getElementById('btn-contar');
const botaoTema = document.getElementById('btn-tema');

let cliques = 0;

// Evento para somar cliques
botaoContar.addEventListener('click', () => {
  cliques++;
    textoContador.textContent = cliques;
    });

    // Evento para alternar entre tema claro e escuro
    botaoTema.addEventListener('click', () => {
      document.body.classList.toggle('modo-escuro');
      });
      