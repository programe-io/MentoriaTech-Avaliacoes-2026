/* =========================================================
   SCRIPT DO BLOG: ARQUIVOS DE SHADYSIDE (FEAR STREET)
   Salve este arquivo como: script.js
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  // 1. FILTRO DE CASOS POR CATEGORIA NO MENU DE NAVEGAÇÃO
  const linksMenu = document.querySelectorAll('nav a');
  const posts = document.querySelectorAll('.post');

  linksMenu.forEach((link) => {
    link.addEventListener('click', (evento) => {
      const categoria = link.textContent.trim().toLowerCase();

      // Mantém a navegação padrão para "Início" e "Sobre o Investigador"
      if (categoria === 'início' || categoria.includes('sobre')) {
        posts.forEach((post) => (post.style.display = 'block'));
        return;
      }

      evento.preventDefault();

      posts.forEach((post) => {
        const tag = post.querySelector('.post-tag').textContent.toLowerCase();

        if (
          (categoria.includes('trilogia') && (tag.includes('trilogia') || tag.includes('1978'))) ||
          (categoria.includes('livros') && tag.includes('literatura'))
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

  const dossiesCompletos = [
    ' Ao conectar as três linhas do tempo de trás para frente, a narrativa mostra como o pacto feito por Solomon Goode condenou gerações inteiras de moradores de Shadyside, enquanto culpava injustamente Sarah Fier pela maldição.',
    ' A trilha sonora recheada de clássicos do rock dos anos 70, o clima claustrofóbico dos túneis subterrâneos e o laço emocional entre as irmãs Berman elevam o segundo capítulo ao ponto alto da trilogia.',
    ' Publicada originalmente a partir de 1989, a coleção possui dezenas de volumes independentes e trilogias próprias que exploram a origem da família Fier e os mistérios da mansão incendiada.'
  ];

  botoesDossie.forEach((botao, index) => {
    let aberto = false;
    const paragrafo = botao.previousElementSibling;
    const textoOriginal = paragrafo.textContent;

    botao.addEventListener('click', (evento) => {
      evento.preventDefault();

      if (!aberto) {
        paragrafo.textContent = textoOriginal + (dossiesCompletos[index] || '');
        botao.textContent = 'Fechar dossiê';
        aberto = true;
      } else {
        paragrafo.textContent = textoOriginal;
        botao.textContent = 'Abrir dossiê';
        aberto = false;
      }
    });
  });

  // 3. ARQUIVO CONFIDENCIAL DOS ASSASSINOS DE SHADYSIDE
  const listaAssassinos = document.querySelectorAll('.lista-assassinos li');

  const fichasAssassinos = {
    'Máscara de Caveira': '💀 NOME: Ryan Torres (1994) | LOCAL: Shopping de Shadyside | ARMA: Faca de caça.',
    'Tommy Slater': '🪓 ANO: 1978 | LOCAL: Acampamento Nightwing | ARMA: Machado de lenhador.',
    'Ruby Lane': '🎭 ANO: 1965 | HISTÓRICO: Jovem cantora possuída pela maldição que assassinou os amigos durante uma festa.',
    'Billy Barker': '⚾ ANO: 1922 | ARMA: Taco de beisebol | CARACTERÍSTICA: Usava uma máscara de saco na cabeça.',
    'Cyrus Miller': '✂️ ANO: 1666 | LOCAL: Vilarejo de Union | HISTÓRICO: Primeiro possuído após o pacto original da família Goode.'
  };

  listaAssassinos.forEach((item) => {
    item.style.cursor = 'pointer';
    item.title = 'Clique para consultar o arquivo policial';

    item.addEventListener('click', () => {
      const texto = item.textContent;
      for (const chave in fichasAssassinos) {
        if (texto.includes(chave)) {
          alert(`📁 ARQUIVO POLICIAL DE SHADYSIDE:\n\n${fichasAssassinos[chave]}`);
        }
      }
    });
  });

  // 4. MENSAGEM TEMÁTICA NO CONSOLE
  console.log('🔪 Arquivos de Shadyside carregados. Cuidado ao entrar na Floresta de Nightwing!');
});
