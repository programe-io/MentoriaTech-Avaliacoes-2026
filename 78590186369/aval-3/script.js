/* =========================================================
   SCRIPT DO BLOG: ARQUIVOS DA TORRE DE VIGILÂNCIA (LIGA DA JUSTIÇA)
   Salve este arquivo como: script.js
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  // 1. FILTRO DE DOSSIÊS POR CATEGORIA NO MENU DE NAVEGAÇÃO
  const linksMenu = document.querySelectorAll('nav a');
  const posts = document.querySelectorAll('.post');

  linksMenu.forEach((link) => {
    link.addEventListener('click', (evento) => {
      const categoriaEscolhida = link.textContent.trim().toLowerCase();

      // Mantém a navegação padrão para "Início" e "Sobre o Autor"
      if (categoriaEscolhida === 'início' || categoriaEscolhida === 'sobre o autor') {
        posts.forEach((post) => (post.style.display = 'block'));
        return;
      }

      evento.preventDefault();

      posts.forEach((post) => {
        const tag = post.querySelector('.post-tag').textContent.toLowerCase();

        if (
          (categoriaEscolhida.includes('hqs') && tag.includes('hqs')) ||
          (categoriaEscolhida.includes('animações') && tag.includes('animação'))
        ) {
          post.style.display = 'block';
        } else {
          post.style.display = 'none';
        }
      });
    });
  });

  // 2. EXPANDIR / RECOLHER DOSSIÊ COMPLETO AO CLICAR NO BOTÃO
  const botoesDossie = document.querySelectorAll('.btn-ler');

  const conteudosCompletos = [
    ' Quando Ra’s al Ghul rouba esses arquivos secretos e neutraliza cada membro usando suas próprias fraquezas — como a kryptonita vermelha no Superman e o medo no Lanterna Verde —, a Liga sobrevive, mas vota pela expulsão de Bruce Wayne, mudando para sempre a relação de confiança da equipe.',
    ' Além da trilha sonora épica, episódios como "Epílogo" e o arco da "Legião do Mal" provaram que histórias de super-heróis podem abordar dilemas políticos, sacrifício e legado com maturidade sem perder o espírito aventureiro dos quadrinhos.',
    ' Enquanto o Superman inspira pelo exemplo e compaixão, a Mulher-Maravilha traz a sabedoria guerreira de Themyscira e o Batman garante que nenhuma ameaça passe despercebida nas sombras. Juntos, eles formam o coração moral e tático do Universo DC.'
  ];

  botoesDossie.forEach((botao, index) => {
    let aberto = false;
    const paragrafo = botao.previousElementSibling;
    const resumoOriginal = paragrafo.textContent;

    botao.addEventListener('click', (evento) => {
      evento.preventDefault();

      if (!aberto) {
        paragrafo.textContent = resumoOriginal + (conteudosCompletos[index] || '');
        botao.textContent = 'Fechar dossiê';
        aberto = true;
      } else {
        paragrafo.textContent = resumoOriginal;
        botao.textContent = 'Acessar dossiê';
        aberto = false;
      }
    });
  });

  // 3. FICHA TÉCNICA INTERATIVA NA LISTA DE MEMBROS DA LIGA
  const membrosLista = document.querySelectorAll('.lista-membros li');

  const arquivosHerois = {
    'Superman': '🦸‍♂️ IDENTIDADE: Clark Kent (Kal-El) | PODERES: Força kryptoniana, voo, visão de calor e sopro congelante.',
    'Batman': '🦇 IDENTIDADE: Bruce Wayne | ESPECIALIDADE: Maior detetive do mundo, artes marciais e estratégia tática.',
    'Mulher-Maravilha': '⚔️ IDENTIDADE: Diana Prince | ARMAMENTO: Laço da Verdade, braceletes indestrutíveis e força divina.',
    'Flash': '⚡ IDENTIDADE: Barry Allen | PODERES: Conexão com a Força de Aceleração, supervelocidade e viagem no tempo.',
    'Lanterna Verde': '💍 IDENTIDADE: Hal Jordan / John Stewart | ARMAMENTO: Anel Energético movido pela força de vontade.',
    'Aquaman': '🔱 IDENTIDADE: Arthur Curry | PODERES: Telepatia marinha, força atlante e domínio do Tridente de Poseidon.',
    'Caçador de Marte': '👽 IDENTIDADE: J’onn J’onzz | PODERES: Telepatia, metamorfose, intangibilidade e visão marciana.'
  };

  membrosLista.forEach((item) => {
    item.style.cursor = 'pointer';
    item.title = 'Clique para abrir o arquivo confidencial do herói';

    item.addEventListener('click', () => {
      const textoItem = item.textContent;
      for (const heroi in arquivosHerois) {
        if (textoItem.includes(heroi)) {
          alert(`📡 TRANSMISSÃO DA TORRE DE VIGILÂNCIA:\n\n${arquivosHerois[heroi]}`);
        }
      }
    });
  });

  // 4. MENSAGEM DE SISTEMA NO CONSOLE
  console.log('🛡️ Conexão estabelecida com o satélite da Torre de Vigilância. Bem-vindo, agente!');
});
