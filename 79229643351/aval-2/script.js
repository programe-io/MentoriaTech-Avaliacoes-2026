/* =========================================================
   SCRIPT DO BLOG: CRÔNICAS DE ALEXANDRIA (THE WALKING DEAD)
   Salve este arquivo como: script.js
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  // 1. FILTRO DE REGISTROS POR CATEGORIA NO MENU DE NAVEGAÇÃO
  const linksMenu = document.querySelectorAll('nav a');
  const posts = document.querySelectorAll('.post');

  linksMenu.forEach((link) => {
    link.addEventListener('click', (evento) => {
      const categoria = link.textContent.trim().toLowerCase();

      // Mantém o comportamento padrão para "Início" e "Sobre o Sobrevivente"
      if (categoria === 'início' || categoria.includes('sobre')) {
        posts.forEach((post) => (post.style.display = 'block'));
        return;
      }

      evento.preventDefault();

      posts.forEach((post) => {
        const tag = post.querySelector('.post-tag').textContent.toLowerCase();

        if (
          (categoria.includes('temporadas') && (tag.includes('arco') || tag.includes('personagens'))) ||
          (categoria.includes('hqs') && tag.includes('hqs'))
        ) {
          post.style.display = 'block';
        } else {
          post.style.display = 'none';
        }
      });
    });
  });

  // 2. EXPANDIR / RECOLHER REGISTRO COMPLETO AO CLICAR NO BOTÃO
  const botoesLer = document.querySelectorAll('.btn-ler');

  const registrosCompletos = [
    ' No entanto, foi justamente a união entre a experiência de combate adquirida na prisão e a estrutura urbana de Alexandria que permitiu ao grupo sobreviver à horda gigante e enfrentar ameaças organizadas como os Salvadores e os Sussurradores.',
    ' Nos quadrinhos, personagens como Sophia e Carl têm papéis fundamentais até o desfecho da história em Commonwealth, enquanto a série apostou em arcos inéditos que deram origem aos spin-offs atuais pelo mundo.',
    ' Cada decisão difícil tomada por Carol — mesmo quando isolada do grupo — mostrou que sobreviver ao apocalipse exige tanto inteligência emocional quanto frieza nos momentos críticos.'
  ];

  botoesLer.forEach((botao, index) => {
    let expandido = false;
    const paragrafo = botao.previousElementSibling;
    const textoResumido = paragrafo.textContent;

    botao.addEventListener('click', (evento) => {
      evento.preventDefault();

      if (!expandido) {
        paragrafo.textContent = textoResumido + (registrosCompletos[index] || '');
        botao.textContent = 'Recolher registro';
        expandido = true;
      } else {
        paragrafo.textContent = textoResumido;
        botao.textContent = 'Ler registro completo';
        expandido = false;
      }
    });
  });

  // 3. ARQUIVO INTERATIVO DAS COMUNIDADES NA BARRA LATERAL
  const itensComunidades = document.querySelectorAll('.lista-comunidades li');

  const infosComunidades = {
    'Acampamento de Atlanta': '🌲 Primeiro refúgio do grupo nos arredores de Atlanta, liderado inicialmente por Shane e Rick.',
    'Fazenda da Família Greene': '🚜 Lar de Hershel Greene. Parecia um porto seguro até a invasão da horda no final da 2ª temporada.',
    'Prisão de West Georgia': '⛓️ Fortaleza conquistada pelo grupo e palco do conflito histórico contra o Governador de Woodbury.',
    'Zona Segura de Alexandria': '🏘️ Comunidade murada na Virgínia que se tornou o lar definitivo dos protagonistas.',
    'Hilltop': '🌾 Comunidade agrícola liderada posteriormente por Maggie Rhee, peça-chave na aliança contra Negan.',
    'O Reino': '👑 Liderado pelo Rei Ezekiel e sua tigresa Shiva, marcado pela cultura teatral e espírito solidário.',
    'Santuário': '🦇 Base industrial dos Salvadores, comandada por Negan sob um rígido sistema de tributos.'
  };

  itensComunidades.forEach((item) => {
    item.style.cursor = 'pointer';
    item.title = 'Clique para ver informações desta comunidade';

    item.addEventListener('click', () => {
      const texto = item.textContent;
      for (const local in infosComunidades) {
        if (texto.includes(local)) {
          alert(`📻 TRANSMISSÃO DE RÁDIO — ${local.toUpperCase()}:\n\n${infosComunidades[local]}`);
        }
      }
    });
  });

  // 4. MENSAGEM TEMÁTICA NO CONSOLE
  console.log('🧟 Frequência de Alexandria conectada. Mantenha os portões fechados!');
});
