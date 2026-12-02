// Aguarda o carregamento completo do HTML
document.addEventListener('DOMContentLoaded', () => {
  
  // 1. Atualiza o ano automaticamente no rodapé
  const spanAno = document.getElementById('ano-atual');
  spanAno.textContent = new Date().getFullYear();

  // 2. Alternar Modo Claro / Modo Escuro
  const btnTema = document.getElementById('btn-tema');
  btnTema.addEventListener('click', () => {
    document.body.classList.toggle('modo-escuro');
    
    if (document.body.classList.contains('modo-escuro')) {
      btnTema.textContent = '☀️ Modo Claro';
    } else {
      btnTema.textContent = '🌙 Modo Escuro';
    }
  });

  // 3. Sistema de Curtidas nos Posts
  const botoesCurtir = document.querySelectorAll('.btn-curtir');
  botoesCurtir.forEach((botao) => {
    botao.addEventListener('click', () => {
      const contador = botao.querySelector('.contador');
      let curtidas = parseInt(contador.textContent);
      curtidas++;
      contador.textContent = curtidas;
    });
  });

  // 4. Filtro por Categoria
  const linksFiltro = document.querySelectorAll('[data-filtro]');
  const posts = document.querySelectorAll('.post');

  linksFiltro.forEach((link) => {
    link.addEventListener('click', (evento) => {
      evento.preventDefault();
      const categoriaSelecionada = link.getAttribute('data-filtro');

      posts.forEach((post) => {
        const categoriaPost = post.getAttribute('data-categoria');
        
        if (categoriaSelecionada === 'todos' || categoriaSelecionada === categoriaPost) {
          post.style.display = 'block';
        } else {
          post.style.display = 'none';
        }
      });
    });
  });

  // 5. Busca em tempo real pelo título ou conteúdo
  const campoBusca = document.getElementById('campo-busca');
  campoBusca.addEventListener('input', () => {
    const termo = campoBusca.value.toLowerCase();

    posts.forEach((post) => {
      const textoPost = post.textContent.toLowerCase();
      
      if (textoPost.includes(termo)) {
        post.style.display = 'block';
      } else {
        post.style.display = 'none';
      }
    });
  });

});
