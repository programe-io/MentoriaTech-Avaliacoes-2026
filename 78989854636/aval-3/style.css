
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>GAME ZONE</title>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  font-family: Arial, sans-serif;
}

body {
  background: #090b12;
  color: white;
}

header {
  background: #131722;
  padding: 22px 8%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 15px;
}

.logo {
  font-size: 27px;
  color: #00ff88;
  font-weight: bold;
}

nav a {
  color: white;
  text-decoration: none;
  margin-left: 15px;
}

.hero {
  text-align: center;
  padding: 90px 20px;
  background: linear-gradient(135deg, #101b28, #22113b);
}

.hero h1 {
  font-size: clamp(35px, 7vw, 60px);
  margin-bottom: 20px;
}

.hero span {
  color: #00ff88;
}

.hero p {
  color: #bbb;
  margin-bottom: 25px;
}

button {
  background: #00ff88;
  color: #07120c;
  border: none;
  padding: 13px 25px;
  border-radius: 8px;
  cursor: pointer;
  font-weight: bold;
}

button:hover {
  background: #00cc70;
}

section {
  padding: 55px 8%;
}

h2 {
  margin-bottom: 25px;
  color: #00ff88;
}

.search {
  width: 100%;
  padding: 15px;
  border-radius: 8px;
  border: 1px solid #333;
  background: #171d29;
  color: white;
  margin-bottom: 30px;
}

.games {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 20px;
}

.game {
  background: #171d29;
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid #303746;
  transition: .3s;
}

.game:hover {
  transform: translateY(-7px);
  border-color: #00ff88;
}

.cover {
  height: 140px;
  display: grid;
  place-items: center;
  font-size: 55px;
  background: linear-gradient(135deg, #123d34, #35204d);
}

.game-content {
  padding: 20px;
}

.game-content p {
  color: #aaa;
  margin: 12px 0;
}

.game-content button {
  width: 100%;
}

footer {
  text-align: center;
  padding: 25px;
  background: #131722;
  color: #888;
}

</style>
</head>

<body>

<header>
  <div class="logo">🎮 GAME ZONE</div>

  <nav>
    <a href="#inicio">Início</a>
    <a href="#jogos">Jogos</a>
    <a href="#sobre">Sobre</a>
  </nav>
</header>

<div class="hero" id="inicio">
  <h1>ENTRE NO MUNDO DOS <span>JOGOS</span></h1>
  <p>Descubra jogos incríveis e explore novas aventuras!</p>
  <button onclick="irJogos()">VER JOGOS</button>
</div>

<section id="jogos">
  <h2>🔥 JOGOS EM DESTAQUE</h2>

  <input
    class="search"
    id="pesquisa"
    placeholder="🔎 Pesquisar jogos..."
    oninput="filtrarJogos()"
  >

  <div class="games" id="lista">

    <div class="game" data-nome="aventura espacial">
      <div class="cover">🚀</div>
      <div class="game-content">
        <h3>Aventura Espacial</h3>
        <p>Explore o universo e descubra novos planetas.</p>
        <button onclick="abrirJogo('Aventura Espacial')">
          JOGAR
        </button>
      </div>
    </div>

    <div class="game" data-nome="corrida radical">
      <div class="cover">🏎️</div>
      <div class="game-content">
        <h3>Corrida Radical</h3>
        <p>Prepare seu carro para uma corrida emocionante.</p>
        <button onclick="abrirJogo('Corrida Radical')">
          JOGAR
        </button>
      </div>
    </div>

    <div class="game" data-nome="mundo zumbi">
      <div class="cover">🧟</div>
      <div class="game-content">
        <h3>Mundo Zumbi</h3>
        <p>Descubra um mundo cheio de mistérios.</p>
        <button onclick="abrirJogo('Mundo Zumbi')">
          JOGAR
        </button>
      </div>
    </div>

    <div class="game" data-nome="aventura ninja">
      <div class="cover">🥷</div>
      <div class="game-content">
        <h3>Aventura Ninja</h3>
        <p>Entre em uma aventura cheia de desafios.</p>
        <button onclick="abrirJogo('Aventura Ninja')">
          JOGAR
        </button>
      </div>
    </div>

  </div>
</section>

<section id="sobre">
  <h2>SOBRE GAME ZONE</h2>
  <p>
    GAME ZONE é um projeto de site gamer criado
    para apresentar jogos e experiências digitais.
  </p>
</section>

<footer>
  © 2026 GAME ZONE - Todos os direitos reservados.
</footer>

<script>
function irJogos() {
  document.getElementById("jogos").scrollIntoView({
    behavior: "smooth"
  });
}

function abrirJogo(nome) {
  alert("Você selecionou: " + nome + " 🎮");
}

function filtrarJogos() {
  const busca = document
    .getElementById("pesquisa")
    .value.toLowerCase();

  document.querySelectorAll(".game").forEach(jogo => {
    const nome = jogo.dataset.nome;
    jogo.style.display = nome.includes(busca) ? "block" : "none";
  });
}
</script>

</body>
</html>
