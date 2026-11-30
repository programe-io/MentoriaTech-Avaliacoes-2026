
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: Arial, sans-serif;
    background-color: #111;
    color: white;
}

header {
    background: #000;
    padding: 25px;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

header h1 {
    color: #c9a45c;
    font-size: 24px;
}

nav a {
    color: white;
    text-decoration: none;
    margin-left: 20px;
    transition: 0.3s;
}

nav a:hover {
    color: #c9a45c;
}

.inicio {
    height: 450px;
    background: linear-gradient(
        rgba(0,0,0,0.7),
        rgba(0,0,0,0.7)
    ), #333;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    text-align: center;
    padding: 20px;
}

.inicio h2 {
    font-size: 40px;
    color: #c9a45c;
    margin-bottom: 15px;
}

.botao {
    display: inline-block;
    background: #c9a45c;
    color: black;
    padding: 12px 25px;
    text-decoration: none;
    margin-top: 20px;
    border-radius: 5px;
    font-weight: bold;
}

.botao:hover {
    background: white;
}

.sobre, .servicos, .contato {
    padding: 60px 20px;
    text-align: center;
}

h2 {
    color: #c9a45c;
    margin-bottom: 20px;
}

.cards {
    display: flex;
    justify-content: center;
    gap: 25px;
    flex-wrap: wrap;
}

.card {
    background: #222;
    padding: 30px;
    width: 250px;
    border-radius: 10px;
    border: 1px solid #c9a45c;
}

.card h3 {
    color: #c9a45c;
    margin-bottom: 15px;
}

footer {
    background: black;
    text-align: center;
    padding: 20px;
    color: #aaa;
}

@media (max-width: 600px) {
    header {
        flex-direction: column;
        gap: 20px;
    }

    nav a {
        margin: 5px;
    }

    .inicio h2 {
        font-size: 28px;
    }
}
