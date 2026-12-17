<!DOCTYPE html>
<html lang="pt-br">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Meu Blog de Games</title>
<link rel="stylesheet" href="style.css">
</head>
<body>

<nav>
  <a href="#inicio">Início</a>
    <a href="#galeria">Galeria</a>
      <a href="#colunas">Colunas</a>
        <a href="#contatos">Contatos</a>
        </nav>

        <header id="inicio">
          <h1>🎮 Meu Blog de Games</h1>
            <p>Vídeos e Notícias Todos os Dias, deixa o like!</p>
              <button onclick="curtir()">❤️ Curtir (<span id="likes">0</span>)</button>
                <button onclick="mudarTema()">🌙 Mudar Tema</button>
                </header>

                <main>
                  <section id="galeria">
                      <h2>Galeria</h2>
                          <div class="cards">
                                <div class="card">
                                        <div class="emoji">⚔️</div>
                                                <h3>Jogo de Ação</h3>
                                                        <p>Review completo e gameplay</p>
                                                                <button onclick="abrirJogo('Jogo de Ação')">Jogar</button>
                                                                      </div>
                                                                            <div class="card">
                                                                                    <div class="emoji">🏎️</div>
                                                                                            <h3>Jogo de Corrida</h3>
                                                                                                    <p>Os carros mais rápidos</p>
                                                                                                            <button onclick="abrirJogo('Jogo de Corrida')">Jogar</button>
                                                                                                                  </div>
                                                                                                                        <div class="card">
                                                                                                                                <div class="emoji">⚽</div>
                                                                                                                                        <h3>Jogo de Futebol</h3>
                                                                                                                                                <p>Campeonato com os amigos</p>
                                                                                                                                                        <button onclick="abrirJogo('Jogo de Futebol')">Jogar</button>
                                                                                                                                                              </div>
                                                                                                                                                                  </div>
                                                                                                                                                                    </section>

                                                                                                                                                                      <section id="colunas">
                                                                                                                                                                          <h2>Colunas</h2>
                                                                                                                                                                              <article>
                                                                                                                                                                                    <h3>🔥 Novidade da Semana</h3>
                                                                                                                                                                                          <p id="texto1">Clique para ler a notícia completa...</p>
                                                                                                                                                                                                <button onclick="mostrarNoticia()">Ler notícia</button>
                                                                                                                                                                                                    </article>
                                                                                                                                                                                                        <article>
                                                                                                                                                                                                              <h3>🏆 Top 5 Jogos do Mês</h3>
                                                                                                                                                                                                                    <p>1º Ação, 2º Corrida, 3º Futebol, 4º Aventura, 5º Luta.</p>
                                                                                                                                                                                                                        </article>
                                                                                                                                                                                                                          </section>

                                                                                                                                                                                                                            <section id="contatos">
                                                                                                                                                                                                                                <h2>Contatos</h2>
                                                                                                                                                                                                                                    <input type="text" id="nome" placeholder="Seu nome">
                                                                                                                                                                                                                                        <input type="email" id="email" placeholder="Seu e-mail">
                                                                                                                                                                                                                                            <textarea id="mensagem" placeholder="Sua mensagem" rows="4"></textarea>
                                                                                                                                                                                                                                                <button onclick="enviar()">Enviar Mensagem</button>
                                                                                                                                                                                                                                                    <p id="msg"></p>
                                                                                                                                                                                                                                                      </section>
                                                                                                                                                                                                                                                      </main>

                                                                                                                                                                                                                                                      <footer>
                                                                                                                                                                                                                                                        <p>Meu Blog de Games © 2026 - Feito na Mentoria Tech</p>
                                                                                                                                                                                                                                                        </footer>

                                                                                                                                                                                                                                                        <script src="script.js"></script>
                                                                                                                                                                                                                                                        </body>
                                                                                                                                                                                                                                                        </html>