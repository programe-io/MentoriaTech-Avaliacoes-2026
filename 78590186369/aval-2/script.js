/* =========================================================
   SCRIPT DO BLOG: CRÔNICAS DO ACAMPAMENTO (PERCY JACKSON)
   Salve este arquivo como: script.js
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  // 1. FILTRO DE POSTAGENS POR CATEGORIA (MENU DE NAVEGAÇÃO)
  const linksMenu = document.querySelectorAll('nav a');
  const posts = document.querySelectorAll('.post');

  linksMenu.forEach((link) => {
    link.addEventListener('click', (evento) => {
      const textoMenu = link.textContent.trim().toLowerCase();

      // Mantém a rolagem normal para "Início" e "Sobre Mim"
      if (textoMenu === 'início' || textoMenu === 'sobre mim') {
        posts.forEach((post) => (post.style.display = 'block'));
        return;
      }

      evento.preventDefault();

      posts.forEach((post) => {
        const tag = post.querySelector('.post-tag').textContent.toLowerCase();
        const titulo = post.querySelector('h2').textContent.toLowerCase();

        // Exibe apenas posts relacionados ao link clicado
        if (
          (textoMenu === 'resenhas' && tag.includes('resenha')) ||
          (textoMenu === 'missões' && (tag.includes('opinião') || titulo.includes('batalhas')))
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

  const textosCompletos = [
    ' Além da narrativa ágil de Rick Riordan, o primeiro livro apresenta personagens cativantes como Annabeth Chase e Grover Underwood. A forma como o Acampamento Meio-Sangue funciona cria uma sensação imediata de pertencimento para qualquer leitor que já se sentiu deslocado no mundo mortal.',
    ' Em destaque especial fica a batalha no Labirinto e o confronto final em Manhattan contra o exército de Cronos. A cada duelo, Percy aprende que ser filho de Poseidon vai muito além de controlar as marés: exige lealdade fatal e coragem para desafiar até mesmo os deuses.',
    ' Se você ama estratégia e leitura, certamente seria reclamado por Atena. Já se prefere música, arco e flecha ou medicina, o Chalé 7 de Apolo é o seu lugar. E para os viajantes e pregadores de peças, Hermes sempre deixa um espaço livre no Chalé 11!'
  ];

  botoesLer.forEach((botao, index) => {
    let expandido = false;
    const paragrafo = botao.previousElementSibling;
    const textoOriginal = paragrafo.textContent;

    botao.addEventListener('click', (evento) => {
      evento.preventDefault();

      if (!expandido) {
        paragrafo.textContent = textoOriginal + (textosCompletos[index] || '');
        botao.textContent = 'Recolher crônica';
        expandido = true;
      } else {
        paragrafo.textContent = textoOriginal;
        botao.textContent = 'Ler crônica completa';
        expandido = false;
      }
    });
  });

  // 3. INTERAÇÃO NA LISTA DE CHALÉS (RECLAMAÇÃO OLIMPIANA)
  const itensChales = document.querySelectorAll('.lista-chales li');

  const mensagensDeuses = {
    'Chalé 1': '⚡ Um trovão ecoa no céu! Zeus reconheceu você como seu filho(a).',
    'Chalé 3': '🌊 Um tridente verde-mar brilha sobre sua cabeça! Poseidon te reclamou.',
    'Chalé 6': '🦉 Uma coruja cinzenta pousa ao seu lado! Atena te reclamou.',
    'Chalé 7': '☀️ Uma lira dourada surge no ar! Apolo te reclamou.',
    'Chalé 11': '👟 Um caduceu luminoso aparece! Hermes te deu boas-vindas ao chalé.',
    'Chalé 13': '💀 O chão treme e sombras te cercam! Hades te reclamou.'
  };

  itensChales.forEach((item) => {
    item.style.cursor = 'pointer';
    item.title = 'Clique para ser reclamado por este chalé';

    item.addEventListener('click', () => {
      const texto = item.textContent;
      for (const chale in mensagensDeuses) {
        if (texto.includes(chale)) {
          alert(mensagensDeuses[chale]);
        }
      }
    });
  });

  // 4. SAUDAÇÃO TEMÁTICA NO CONSOLE
  console.log('🔱 Bem-vindo ao Acampamento Meio-Sangue! Cuidado com os monstros na Névoa.');
});
