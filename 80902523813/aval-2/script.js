/* =========================================================
   SCRIPT DO BLOG: ALÉM DO GUARDA-ROUPA (CRÔNICAS DE NÁRNIA)
   Salve este arquivo como: script.js
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  // 1. FILTRO DE CRÔNICAS POR CATEGORIA NO MENU DE NAVEGAÇÃO
  const linksMenu = document.querySelectorAll('nav a');
  const posts = document.querySelectorAll('.post');

  linksMenu.forEach((link) => {
    link.addEventListener('click', (evento) => {
      const categoria = link.textContent.trim().toLowerCase();

      // Mantém o comportamento padrão para "Início" e "Sobre o Viajante"
      if (categoria === 'início' || categoria.includes('sobre')) {
        posts.forEach((post) => (post.style.display = 'block'));
        return;
      }

      evento.preventDefault();

      posts.forEach((post) => {
        const tag = post.querySelector('.post-tag').textContent.toLowerCase();

        if (
          (categoria.includes('livros') && (tag.includes('leitura') || tag.includes('aventuras'))) ||
          (categoria.includes('simbolismos') && tag.includes('simbolismo'))
        ) {
          post.style.display = 'block';
        } else {
          post.style.display = 'none';
        }
      });
    });
  });

  // 2. EXPANDIR / RECOLHER CRÔNICA COMPLETA AO CLICAR NO BOTÃO
  const botoesLer = document.querySelectorAll('.btn-ler');

  const cronicasCompletas = [
    ' Seguir a ordem de publicação (1950–1956) preserva o encanto da descoberta gradual de Nárnia e o mistério em torno de Aslan e do Professor Kirke. Já a ordem cronológica interna funciona muito bem em releituras para observar toda a linha do tempo desde a fundação até o fim do mundo narniano.',
    ' Além disso, o lampião funciona como um farol de memória e esperança para os irmãos Pevensie, lembrando-os de que a porta entre o mundo real e o reino encantado nunca se fecha totalmente para aqueles que aprendem a enxergar além das aparências.',
    ' No instante em que Aslan remove as escamas de dragão de Eustáquio, a história entrega uma das passagens mais marcantes de toda a obra de C.S. Lewis sobre mudança interior, humildade e verdadeira amizade.'
  ];

  botoesLer.forEach((botao, index) => {
    let expandido = false;
    const paragrafo = botao.previousElementSibling;
    const textoResumido = paragrafo.textContent;

    botao.addEventListener('click', (evento) => {
      evento.preventDefault();

      if (!expandido) {
        paragrafo.textContent = textoResumido + (cronicasCompletas[index] || '');
        botao.textContent = 'Recolher crônica';
        expandido = true;
      } else {
        paragrafo.textContent = textoResumido;
        botao.textContent = 'Ler crônica completa';
        expandido = false;
      }
    });
  });

  // 3. SINOPSES INTERATIVAS DOS SETE VOLUMES NA BARRA LATERAL
  const itensLivros = document.querySelectorAll('.lista-livros li');

  const sinopsesNarnia = {
    'O Sobrinho do Mago': '📖 Digory e Polly descobrem os anéis mágicos do Tio André e testemunham Aslan criando o mundo de Nárnia através de sua canção.',
    'O Leão, a Feiticeira e o Guarda-Roupa': '🦁 Pedro, Susana, Edmundo e Lúcia atravessam um guarda-roupa mágico e ajudam Aslan a libertar Nárnia do inverno eterno da Feiticeira Branca.',
    'O Cavalo e seu Menino': '🐎 O jovem Shasta e o cavalo falante Bri fogem da Calormânia rumo a Nárnia para alertar o Rei Pedro sobre um ataque surpresa.',
    'Príncipe Caspian': '⚔️ Séculos depois da Era de Ouro, os irmãos Pevensie retornam a Nárnia para ajudar o jovem Príncipe Caspian a restaurar a liberdade dos narnianos.',
    'A Viagem do Peregrino da Alvorada': '⛵ Lúcia, Edmundo e seu primo Eustáquio navegam com o Rei Caspian pelos mares orientais em busca dos sete fidalgos desaparecidos.',
    'A Cadeira de Prata': '🦉 Eustáquio e Jill Pole são convocados por Aslan para resgatar o Príncipe Rilian, filho desaparecido de Caspian, nas terras subterrâneas.',
    'A Última Batalha': '👑 Nos dias finais de Nárnia, o Rei Tirian enfrenta um falso Aslan e conduz os fiéis rumo à verdadeira Nárnia além das portas.'
  };

  itensLivros.forEach((item) => {
    item.style.cursor = 'pointer';
    item.title = 'Clique para ler a sinopse deste volume';

    item.addEventListener('click', () => {
      const texto = item.textContent;
      for (const titulo in sinopsesNarnia) {
        if (texto.includes(titulo)) {
          alert(`🦁 CRÔNICAS DE NÁRNIA — ${titulo.toUpperCase()}:\n\n${sinopsesNarnia[titulo]}`);
        }
      }
    });
  });

  // 4. MENSAGEM TEMÁTICA NO CONSOLE
  console.log('🦁 Você atravessou o guarda-roupa! Bem-vindo às terras de Nárnia.');
});
