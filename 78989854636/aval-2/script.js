
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>NEON TECH</title>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  font-family: Arial, sans-serif;
}

body {
  background: #080817;
  color: white;
}

header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 25px 8%;
  background: #101025;
  border-bottom: 1px solid #272750;
}

.logo {
  font-size: 26px;
  color: #a855f7;
  font-weight: bold;
}

nav a {
  color: white;
  text-decoration: none;
  margin-left: 20px;
}

.hero {
  min-height: 75vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  padding: 30px;
}

.hero h1 {
  font-size: clamp(40px, 8vw, 70px);
  text-shadow: 0 0 25px #a855f7;
}

.hero span {
  color: #a855f7;
}

.hero p {
  margin: 20px 0;
  color: #aaa;
  font-size: 18px;
}

.btn {
  padding: 15px 35px;
  background: #a855f7;
  color: white;
  border: none;
  border-radius: 30px;
  cursor: pointer;
  font-weight: bold;
  transition: .3s;
}

.btn:hover {
  background: #7e22ce;
  transform: scale(1.08);
  box-shadow: 0 0 25px #a855f7;
}

section {
  padding: 60px 8%;
  text-align: center;
}

.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 25px;
  margin-top: 35px;
}

.card {
  background: #15152e;
  padding: 35px 20px;
  border: 1px solid #373765;
  border-radius: 15px;
  transition: .3s;
}

.card:hover {
  transform: translateY(-10px);
  border-color: #a855f7;
  box-shadow: 0 0 20px #7e22ce55;
}

.card h3 {
  color: #c084fc;
  margin-bottom: 15px;
}

.card p {
  color: #aaa;
}

footer {
  padding: 25px;
  background: #101025;
  text-align: center;
  color: #888;
}

</style>
</head>

<body>

<header>
  <div class="logo">NEON TECH</div>

  <nav>
    <a href="#inicio">Início</a>
    <a href="#servicos">Serviços</a>
    <a href="#contato">Contato</a>
  </nav>
</header>

<div class="hero" id="inicio">
  <h1>O FUTURO É <span>AGORA</span></h1>

  <p>Explore novas tecnologias e descubra possibilidades.</p>

  <button class="btn" onclick="explorar()">
    EXPLORAR
  </button>
</div>

<section id="servicos">
  <h2>NOSSOS SERVIÇOS</h2>

  <div class="cards">

    <div class="card">
      <h3>💻 Desenvolvimento</h3>
      <p>Criação de sites modernos e sistemas digitais.</p>
    </div>

    <div class="card">
      <h3>🤖 Inteligência Artificial</h3>
      <p>Conheça o poder da inteligência artificial.</p>
    </div>

    <div class="card">
      <h3>🚀 Tecnologia</h3>
      <p>Ideias inovadoras para o mundo digital.</p>
    </div>

  </div>
</section>

<section id="contato">
  <h2>FALE CONOSCO</h2>
  <p style="margin:20px">
    Entre em contato e descubra novas possibilidades!
  </p>
  <button class="btn" onclick="contato()">
    ENTRAR EM CONTATO
  </button>
</section>

<footer>
  © 2026 NEON TECH - Todos os direitos reservados.
</footer>

<script>
function explorar() {
  document.getElementById("servicos").scrollIntoView({
    behavior: "smooth"
  });
}

function contato() {
  alert("Obrigado por visitar a NEON TECH! 🚀");
}
</script>

</body>
</html>
