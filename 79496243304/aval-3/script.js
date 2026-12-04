
<!DOCTYPE html>
<html lang="pt-br">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>RedGram</title>

<style>
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: Arial, sans-serif;
}

body {
    background: #f5f5f5;
    color: #222;
}

header {
    background: #c40024;
    color: white;
    padding: 18px 30px;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.logo {
    font-size: 28px;
    font-weight: bold;
}

header input {
    padding: 10px;
    border: none;
    border-radius: 20px;
    outline: none;
}

.container {
    max-width: 900px;
    margin: 30px auto;
    padding: 15px;
}

.profile {
    display: flex;
    align-items: center;
    gap: 30px;
    background: white;
    padding: 25px;
    border-radius: 12px;
}

.avatar {
    width: 110px;
    height: 110px;
    border-radius: 50%;
    background: #c40024;
    display: flex;
    justify-content: center;
    align-items: center;
    color: white;
    font-size: 40px;
    border: 4px solid #ff6b81;
}

.profile h2 {
    margin-bottom: 10px;
}

.stats {
    display: flex;
    gap: 20px;
    margin: 15px 0;
}

.stories {
    display: flex;
    gap: 20px;
    margin: 30px 0;
    overflow-x: auto;
}

.story {
    text-align: center;
}

.story-circle {
    width: 65px;
    height: 65px;
    border-radius: 50%;
    background: #c40024;
    border: 3px solid #ff879b;
    margin-bottom: 8px;
}

h3 {
    margin-bottom: 15px;
    color: #c40024;
}

.posts {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 8px;
}

.post {
    height: 220px;
    background: #d9a0a9;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 50px;
    cursor: pointer;
}

.post:nth-child(2) {
    background: #a82340;
}

.post:nth-child(3) {
    background: #e4b3bc;
}

.post:nth-child(4) {
    background: #b60028;
}

.post:nth-child(5) {
    background: #e9c6cc;
}

.post:nth-child(6) {
    background: #8e1830;
}

button {
    background: #c40024;
    color: white;
    border: none;
    padding: 10px 20px;
    border-radius: 7px;
    cursor: pointer;
}

button:hover {
    background: #90001b;
}

footer {
    background: #c40024;
    color: white;
    text-align: center;
    padding: 18px;
    margin-top: 40px;
}

@media(max-width:600px) {
    .profile {
        flex-direction: column;
        text-align: center;
    }

    .stats {
        justify-content: center;
    }

    .post {
        height: 120px;
    }

    header input {
        width: 130px;
    }
}
</style>
</head>

<body>

<header>
    <div class="logo">❤️ RedGram</div>
    <input type="text" placeholder="Pesquisar...">
</header>

<div class="container">

    <section class="profile">
        <div class="avatar">S</div>

        <div>
            <h2>@sandro</h2>
            <div class="stats">
                <span><b>6</b> publicações</span>
                <span><b>1.2k</b> seguidores</span>
                <span><b>850</b> seguindo</span>
            </div>

            <p>🔥 Bem-vindo ao meu perfil!</p>
            <p>❤️ Vivendo e compartilhando momentos.</p>
            <br>
            <button onclick="alert('Você está seguindo Sandro!')">
                Seguir
            </button>
        </div>
    </section>

    <section class="stories">
        <div class="story">
            <div class="story-circle"></div>
            <small>Meu dia</small>
        </div>

        <div class="story">
            <div class="story-circle"></div>
            <small>Amigos</small>
        </div>

        <div class="story">
            <div class="story-circle"></div>
            <small>Viagens</small>
        </div>

        <div class="story">
            <div class="story-circle"></div>
            <small>Futebol</small>
        </div>

        <div class="story">
            <div class="story-circle"></div>
            <small>Momentos</small>
        </div>
    </section>

    <h3>Publicações</h3>

    <section class="posts">
        <div class="post" onclick="curtir(this)">❤️</div>
        <div class="post" onclick="curtir(this)">⚽</div>
        <div class="post" onclick="curtir(this)">📸</div>
        <div class="post" onclick="curtir(this)">🔥</div>
        <div class="post" onclick="curtir(this)">🌅</div>
        <div class="post" onclick="curtir(this)">⭐</div>
    </section>

</div>

<footer>
    © 2026 RedGram - Todos os direitos reservados.
</footer>

<script>
function curtir(post) {
    post.innerHTML = post.innerHTML === "❤️" ? "🤍" : "❤️";
}
</script>

</body>
</html>
