(() => {
  const cfg = {
  "nome": "DEYVYD DE SOUSA BARROS",
  "autor": "Deyvyd",
  "tipo": "blog",
  "titulo": "Conexão Digital | Deyvyd",
  "tema": "Tecnologia no cotidiano",
  "cor": "#195d91",
  "clara": "#e5f0fa",
  "posts": [
    [
      "Aplicativos para estudar",
      "Um calendário e uma lista de tarefas ajudam a organizar a semana. A melhor ferramenta é aquela que conseguimos usar com constância."
    ],
    [
      "Meu primeiro site",
      "Meu primeiro site começou com um título e um parágrafo. Depois vieram cores, espaçamentos e os primeiros botões com JavaScript."
    ],
    [
      "Uma ferramenta que eu criaria",
      "Eu criaria uma ferramenta para organizar projetos escolares. Ela mostraria tarefas, datas e uma lista do que já foi concluído."
    ]
  ]
};
  function iniciar() {
    const raiz = document.getElementById('projeto');
    if (!raiz || raiz.dataset.iniciado) return;
    raiz.dataset.iniciado = 'sim';
    raiz.className = cfg.tipo;
    const q = s => raiz.querySelector(s);
    document.documentElement.style.setProperty('--cor', cfg.cor);
    document.documentElement.style.setProperty('--suave', cfg.clara);
    q('.marca').textContent = cfg.titulo;
    q('#tema-projeto').textContent = cfg.tema;
    q('#apresentacao').textContent = 'Por ' + cfg.autor;
    q('#nome').textContent = cfg.nome;
    q('#sobre').textContent = 'Um espaço para compartilhar ideias sobre ' + cfg.tema + '.';
    q('#rodape').textContent = cfg.nome + ' | Projeto de estudo | 2026';
    const blog = cfg.tipo === 'blog';
    const area = q(blog ? '#artigos' : '#feed');

    function el(tag, classe, texto) {
      const n = document.createElement(tag);
      if (classe) n.className = classe;
      if (texto !== undefined) n.textContent = texto;
      return n;
    }

    function imagem(titulo) {
      const ns = 'http://www.w3.org/2000/svg';
      const svg = document.createElementNS(ns, 'svg');
      svg.setAttribute('viewBox', '0 0 900 600');
      svg.setAttribute('width', '900');
      svg.setAttribute('height', '600');

      function forma(tag, atributos) {
        const n = document.createElementNS(ns, tag);
        Object.entries(atributos).forEach(([k,v]) => n.setAttribute(k, v));
        svg.append(n);
        return n;
      }

      forma('rect', {width:900, height:600, fill:cfg.cor});
      forma('circle', {cx:780, cy:80, r:200, fill:'white', opacity:'.18'});
      forma('circle', {cx:800, cy:570, r:270, fill:'white', opacity:'.1'});
      forma('text', {
        x:45, y:310, fill:'white', 'font-size':30,
        'font-family':'Arial', textLength:800, lengthAdjust:'spacingAndGlyphs'
      }).textContent = titulo;

      return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(
        new XMLSerializer().serializeToString(svg)
      );
    }

    function botao(texto, classe, acao) {
      const b = el('button', classe, texto);
      b.type = 'button';
      b.addEventListener('click', acao);
      return b;
    }

    function alternar(b, desligado, ligado) {
      const ativo = b.getAttribute('aria-pressed') !== 'true';
      b.setAttribute('aria-pressed', String(ativo));
      b.textContent = ativo ? ligado : desligado;
    }

    function post(titulo, texto) {
      const artigo = el('article', 'card');

      if (!blog) {
        const cab = el('header', 'post-topo');
        cab.append(el('span', 'avatar', cfg.autor.slice(0,2).toUpperCase()));
        const info = el('div');
        info.append(
          el('strong', '', cfg.autor),
          el('small', '', 'Há 2 horas')
        );
        cab.append(info);
        artigo.append(cab);
      }

      const img = el('img', 'foto');
      img.src = imagem(titulo);
      img.alt = 'Ilustração: ' + titulo;

      const corpo = el('div', 'conteudo');
      corpo.append(el('h2', '', titulo), el('p', '', texto));

      const acoes = el('div', 'acoes');
      const curtir = botao('Curtir · 0', 'curtir', () => {
        alternar(curtir, 'Curtir · 0', 'Curtido · 1');
      });
      curtir.setAttribute('aria-pressed','false');
      acoes.append(curtir);

      if (blog) {
        const mais = el(
          'p',
          'mais',
          'Meu próximo passo é ampliar este artigo com pesquisas e minhas próprias observações.'
        );
        mais.hidden = true;

        const ler = botao('Ler mais', 'ler', () => {
          mais.hidden = !mais.hidden;
          ler.textContent = mais.hidden ? 'Ler mais' : 'Ler menos';
          ler.setAttribute('aria-expanded', String(!mais.hidden));
        });
        ler.setAttribute('aria-expanded', 'false');
        acoes.prepend(ler);
        corpo.append(mais);
      } else {
        const salvar = botao('Salvar', 'salvar', () => {
          alternar(salvar, 'Salvar', 'Salvo');
        });
        salvar.setAttribute('aria-pressed','false');
        acoes.append(salvar);
      }

      corpo.append(acoes);

      if (!blog) {
        const lista = el('ul', 'comentarios');
        lista.setAttribute('aria-label','Comentários');

        const form = el('form', 'comentar');
        const campo = el('input');
        campo.placeholder = 'Escreva um comentário';
        campo.setAttribute('aria-label','Seu comentário');
        campo.required = true;
        campo.maxLength = 200;

        const enviar = el('button', '', 'Enviar');
        enviar.type = 'submit';
        form.append(campo, enviar);

        form.addEventListener('submit', e => {
          e.preventDefault();
          if (!campo.value.trim()) return;
          lista.append(
            el('li', '', cfg.autor + ': ' + campo.value.trim())
          );
          campo.value = '';
        });

        acoes.append(
          botao('Comentar', 'foco', () => campo.focus())
        );
        corpo.append(lista, form);
      }

      artigo.append(img, corpo);
      return artigo;
    }

    cfg.posts.forEach(p => area.append(post(p[0],p[1])));

    function filtrar() {
      const termo = q('#busca').value.toLocaleLowerCase('pt-BR');
      let total = 0;
      area.querySelectorAll('article').forEach(a => {
        a.hidden = !a.textContent.toLocaleLowerCase('pt-BR').includes(termo);
        if (!a.hidden) total++;
      });
      q('#status').textContent = total + ' resultado(s).';
    }

    q('#busca').addEventListener('input', filtrar);

    if (blog) {
      q('#tema').addEventListener('click', e => {
        const ativo = document.body.classList.toggle('escuro');
        e.currentTarget.setAttribute('aria-pressed',String(ativo));
        e.currentTarget.textContent = ativo ? 'Modo claro' : 'Modo escuro';
      });
    } else {
      q('#publicar').addEventListener('submit', e => {
        e.preventDefault();
        const campo = q('#texto');
        if (!campo.value.trim()) return;
        area.prepend(
          post('Nova publicação', campo.value.trim())
        );
        campo.value = '';
        q('#busca').value = '';
        filtrar();
      });

      q('#seguir').addEventListener('click', e => {
        alternar(e.currentTarget,'Seguir','Seguindo');
      });
    }

    if (cfg.tipo === 'instagram') {
      for (let i=0;i<6;i++) {
        const p = cfg.posts[i % cfg.posts.length];
        const b = botao('', '', () => {
          q('#story-titulo').textContent = p[0];
          q('#story-imagem').src = imagem(p[0]);
          q('#story').showModal();
        });

        b.setAttribute('aria-label','Abrir story ' + (i+1));
        const img = el('img');
        img.src = imagem(p[0]);
        img.alt = p[0];
        b.append(img);
        q('#stories').append(b);
      }
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', iniciar, {once:true});
  } else {
    iniciar();
  }
})();