/* =========================================================
   SCRIPT DO BLOG: RECANTO DAS FADAS (FOLCLORE & ENCANTAMENTOS)
   Salve este arquivo como: script.js
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  // 1. FILTRO DE CONTOS POR CATEGORIA NO MENU DE NAVEGAÇÃO
  const linksMenu = document.querySelectorAll('nav a');
  const posts = document.querySelectorAll('.post');

  linksMenu.forEach((link) => {
    link.addEventListener('click', (evento) => {
      const categoria = link.textContent.trim().toLowerCase();

      // Mantém a navegação padrão para "Início" e "Sobre Mim"
      if (categoria === 'início' || categoria.includes('sobre')) {
        posts.forEach((post) => (post.style.display = 'block'));
        return;
      }

      evento.preventDefault();

      posts.forEach((post) => {
        const tag = post.querySelector('.post-tag').textContent.toLowerCase();

        if (
          (categoria.includes('folclore') && (tag.includes('folclore') || tag.includes('cortes'))) ||
          (categoria.includes('jardins') && tag.includes('jardim'))
        ) {
          post.style.display = 'block';
        } else {
          post.style.display = 'none';
        }
      });
    });
  });

  // 2. EXPANDIR / RECOLHER CONTO COMPLETO AO CLICAR NO BOTÃO
  const botoesLer = document.querySelectorAll('.btn-ler');

  const contosCompletos = [
    ' Segundo os relatos antigos, quem entra desavisado dentro de um círculo durante a dança noturna pode perder a noção do tempo mortal, descobrindo que uma única noite na floresta encantada equivale a anos no mundo exterior.',
    ' Além de perfumarem o ambiente, flores como o tomilho-selvagem e a margarida atraem polinizadores essenciais, criando um refúgio vivo onde a natureza parece ganhar um brilho especial ao entardecer.',
    ' Enquanto a Corte Seelie celebra as mudanças das estações com música, luz dourada e bênçãos às colheitas, a Corte Unseelie guarda os mistérios das noites longas, exigindo respeito absoluto às antigas leis da floresta.'
  ];

  botoesLer.forEach((botao, index) => {
    let expandido = false;
    const paragrafo = botao.previousElementSibling;
    const textoResumido = paragrafo.textContent;

    botao.addEventListener('click', (evento) => {
      evento.preventDefault();

      if (!expandido) {
        paragrafo.textContent = textoResumido + (contosCompletos[index] || '');
        botao.textContent = 'Recolher conto';
        expandido = true;
      } else {
        paragrafo.textContent = textoResumido;
        botao.textContent = 'Ler conto completo';
        expandido = false;
      }
    });
  });

  // 3. ENCICLOPÉDIA INTERATIVA DOS SERES FEÉRICOS NA BARRA LATERAL
  const itensReinos = document.querySelectorAll('.lista-reinos li');

  const descricoesFeericas = {
    'Sílfides': '🌸 SÍLFIDES: Espíritos leves do ar e das brisas, associados à inspiração, às nuvens e ao canto dos ventos.',
    'Ondinas': '💧 ONDINAS: Guardiãs dos riachos, lagos e cascatas cristalinas, conhecidas por sua voz melodiosa.',
    'Dríades': '🍃 DRÍADES: Ninfas ligadas profundamente às árvores antigas, protegendo os bosques contra o desmatamento.',
    'Pixies': '✨ PIXIES: Pequenas criaturas brincalhonas dos campos e jardins, famosas por pregarem peças nos viajantes.',
    'Banshees': '🌙 BANSHEES: Espíritos antigos do folclore irlandês ligados às famílias ancestrais e às noites de névoa.'
  };

  itensReinos.forEach((item) => {
    item.style.cursor = 'pointer';
    item.title = 'Clique para descobrir mais sobre este ser mágico';

    item.addEventListener('click', () => {
      const texto = item.textContent;
      for (const ser in descricoesFeericas) {
        if (texto.includes(ser)) {
          alert(`🧚 GRIMÓRIO DO RECANTO DAS FADAS:\n\n${descricoesFeericas[ser]}`);
        }
      }
    });
  });

  // 4. EFEITO MÁGICO DE POEIRA ESTELAR AO MOVER O MOUSE
  document.addEventListener('mousemove', (e) => {
    if (Math.random() > 0.35) return; // Controla a quantidade de brilhos

    const brilho = document.createElement('span');
    brilho.textContent = '✨';
    brilho.style.position = 'fixed';
    brilho.style.left = `${e.clientX}px`;
    brilho.style.top = `${e.clientY}px`;
    brilho.style.pointerEvents = 'none';
    brilho.style.fontSize = `${Math.floor(Math.random() * 10) + 10}px`;
    brilho.style.opacity = '1';
    brilho.style.transition = 'transform 0.8s ease-out, opacity 0.8s ease-out';
    brilho.style.zIndex = '9999';

    document.body.appendChild(brilho);

    requestAnimationFrame(() => {
      brilho.style.transform = `translate(${(Math.random() - 0.5) * 30}px, -25px) scale(0.5)`;
      brilho.style.opacity = '0';
    });

    setTimeout(() => brilho.remove(), 800);
  });

  // 5. MENSAGEM ENCANTADA NO CONSOLE
  console.log('🧚 Bem-vindo ao Recanto das Fadas! Siga a trilha de poeira estelar.');
});
