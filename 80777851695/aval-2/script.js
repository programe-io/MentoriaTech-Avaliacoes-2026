<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Meu Blog - Gabriely</title>
<style>
  *{margin:0;padding:0;box-sizing:border-box;font-family:Arial,sans-serif}
    body{background:#F3E8FF;color:#4A2C6A;transition:0.3s}
      body.dark{background:#2E1A47;color:#F3E8FF}
        body.dark article, body.dark aside, body.dark form{background:#3D235C;color:#F3E8FF}
          header{background:#C4A7E7;color:white;padding:25px;text-align:center}
            header input{padding:9px;width:80%;max-width:400px;border:none;border-radius:20px;margin-top:10px;text-align:center}
              header button{padding:9px 16px;border:none;border-radius:20px;cursor:pointer;margin-top:10px;font-weight:bold;background:white;color:#8B5CF6}
                .container{display:flex;gap:20px;max-width:1000px;margin:20px auto;padding:0 15px}
                  main{flex:3}
                    aside{flex:1;background:white;padding:15px;border-radius:15px;height:fit-content;border:2px solid #E5D0FF}
                      article{background:white;padding:20px;border-radius:15px;margin-bottom:20px;box-shadow:0 2px 8px rgba(180,130,220,0.2);border:1px solid #E5D0FF}
                        article img{width:100%;border-radius:10px;margin:10px 0}
                          article h3{color:#8B5CF6}
                            .like{cursor:pointer;background:#C084FC;color:white;border:none;padding:7px 14px;border-radius:20px;margin-top:5px;font-weight:bold}
                              form{background:white;padding:15px;border-radius:15px;margin-bottom:20px;border:1px solid #E5D0FF}
                                form input, form textarea{width:100%;padding:9px;margin:5px 0;border:1px solid #D8B4FE;border-radius:10px}
                                  form button{background:#9D6EDB;color:white;border:none;padding:11px;border-radius:10px;cursor:pointer;width:100%;font-weight:bold}
                                    footer{background:#9D6EDB;color:white;text-align:center;padding:15px}
                                      @media(max-width:700px){.container{flex-direction:column}}
                                      </style>
                                      </head>
                                      <body>

                                      <header>
                                        <h1>💜 Meu Blog</h1>
                                          <p>Por Gabriely | Aprendendo Desenvolvimento de Sistemas</p>
                                            <input type="text" id="busca" placeholder="🔍 Pesquisar post..." onkeyup="filtrar()">
                                              <br>
                                                <button onclick="modoEscuro()">🌙 Modo Escuro / Claro</button>
                                                </header>

                                                <div class="container">
                                                  <main>
                                                      <form onsubmit="adicionarPost(event)">
                                                            <h3>✍️ Criar novo post</h3>
                                                                  <input type="text" id="titulo" placeholder="Título do post" required>
                                                                        <textarea id="texto" placeholder="Escreva seu texto aqui..." required></textarea>
                                                                              <button type="submit">Publicar Post</button>
                                                                                  </form>

                                                                                      <div id="posts">
                                                                                            <article class="post">
                                                                                                    <h3>Meu primeiro post</h3>
                                                                                                            <p><small>Autor: Gabriely | 08/12/2026</small></p>
                                                                                                                    <img src="https://i.pinimg.com/736x/0c/72/d0/0c72d07dbe15cc58023a3203b127b86d.jpg">
                                                                                                                            <p>Este é o meu primeiro post. Aqui compartilho o que aprendo no curso de Desenvolvimento de Sistemas.</p>
                                                                                                                                    <button class="like" onclick="curtir(this)">💜 Curtir (<span>0</span>)</button>
                                                                                                                                          </article>

                                                                                                                                                <article class="post">
                                                                                                                                                        <h3>O que é um Blog?</h3>
                                                                                                                                                                <p><small>Autor: Gabriely | 08/12/2026</small></p>
                                                                                                                                                                        <img src="https://www.timmer.de/media/70/f5/38/1692339112/Blog-DE.jpg?ts=1692339124">
                                                                                                                                                                                <p>Um blog é um site onde publicamos posts e artigos organizados, com textos, imagens e links.</p>
                                                                                                                                                                                        <button class="like" onclick="curtir(this)">💜 Curtir (<span>0</span>)</button>
                                                                                                                                                                                              </article>

                                                                                                                                                                                                    <article class="post">
                                                                                                                                                                                                            <h3>Aprendendo JavaScript</h3>
                                                                                                                                                                                                                    <p><small>Autor: Gabriely | 08/12/2026</small></p>
                                                                                                                                                                                                                            <img src="https://static.showit.co/v2/315806/wEQnSYy5J0LbsOLLRo_hSA/coffee_and_desk_setup.png/variant/3200/webp">
                                                                                                                                                                                                                                    <p>JavaScript deixa o site interativo: botões, busca, curtidas e modo escuro funcionam com ele.</p>
                                                                                                                                                                                                                                            <button class="like" onclick="curtir(this)">💜 Curtir (<span>0</span>)</button>
                                                                                                                                                                                                                                                  </article>
                                                                                                                                                                                                                                                      </div>
                                                                                                                                                                                                                                                        </main>

                                                                                                                                                                                                                                                          <aside>
                                                                                                                                                                                                                                                              <h3>Categorias</h3>
                                                                                                                                                                                                                                                                  <ul><li>HTML</li><li>CSS</li><li>JavaScript</li><li>Banco de Dados</li></ul>
                                                                                                                                                                                                                                                                      <br>
                                                                                                                                                                                                                                                                          <h3>Sobre mim</h3>
                                                                                                                                                                                                                                                                              <p>Olá! Eu sou a Gabriely, estudante do CETI João Leal, 1º ano de Desenvolvimento de Sistemas.</p>
                                                                                                                                                                                                                                                                                  <br>
                                                                                                                                                                                                                                                                                      <p><b>Total de posts:</b> <span id="total">3</span></p>
                                                                                                                                                                                                                                                                                        </aside>
                                                                                                                                                                                                                                                                                        </div>

                                                                                                                                                                                                                                                                                        <footer><p>© 2026 Meu Blog - Feito por Gabriely</p></footer>

                                                                                                                                                                                                                                                                                        <script>
                                                                                                                                                                                                                                                                                          function modoEscuro(){ document.body.classList.toggle('dark'); }
                                                                                                                                                                                                                                                                                            function curtir(botao){ let span = botao.querySelector('span'); span.textContent = parseInt(span.textContent) + 1; }
                                                                                                                                                                                                                                                                                              function filtrar(){ let termo = document.getElementById('busca').value.toLowerCase(); let posts = document.querySelectorAll('.post'); posts.forEach(p => { p.style.display = p.textContent.toLowerCase().includes(termo) ? 'block' : 'none'; }); }
                                                                                                                                                                                                                                                                                                function adicionarPost(e){ e.preventDefault(); let titulo = document.getElementById('titulo').value; let texto = document.getElementById('texto').value; let div = document.getElementById('posts'); let novo = document.createElement('article'); novo.className = 'post'; novo.innerHTML = `<h3>${titulo}</h3><p><small>Autor: Gabriely | Agora</small></p><p>${texto}</p><button class="like" onclick="curtir(this)">💜 Curtir (<span>0</span>)</button>`; div.prepend(novo); document.getElementById('titulo').value = ''; document.getElementById('texto').value = ''; document.getElementById('total').textContent = document.querySelectorAll('.post').length; alert('Post publicado com sucesso!'); }
                                                                                                                                                                                                                                                                                                </script>

                                                                                                                                                                                                                                                                                                </body>
                                                                                                                                                                                                                                                                                                </html>