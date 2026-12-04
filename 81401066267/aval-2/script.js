/* CONFIGURAÇÕES GERAIS */

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: Arial, sans-serif;
}

html {
    scroll-behavior: smooth;
}

body {
    background-color: #f5f5f5;
    color: #222;
}

/* CABEÇALHO */

header {
    background-color: #111;
    color: white;
    padding: 22px 7%;

    display: flex;
    justify-content: space-between;
    align-items: center;

    flex-wrap: wrap;
    gap: 15px;
}

header h1 {
    font-size: 25px;
    letter-spacing: 2px;
}

nav {
    display: flex;
    gap: 25px;
}

nav a {
    color: white;
    text-decoration: none;
    transition: 0.3s;
}

nav a:hover {
    color: #aaa;
}

.carrinho {
    cursor: pointer;
    font-size: 16px;
}

/* BANNER */

.banner {
    min-height: 450px;

    background: linear-gradient(
        rgba(0,0,0,0.65),
        rgba(0,0,0,0.65)
    ),
    url("https://placehold.co/1600x700/222/fff?text=SNEAKERS+STORE");

    background-size: cover;
    background-position: center;

    display: flex;
    align-items: center;
    justify-content: center;

    text-align: center;
    color: white;
    padding: 40px 20px;
}

.banner h2 {
    font-size: 48px;
    margin-bottom: 20px;
}

.banner p {
    font-size: 19px;
    margin-bottom: 30px;
}

/* BOTÕES */

.botao {
    display: inline-block;

    background-color: white;
    color: black;

    padding: 14px 30px;

    text-decoration: none;
    font-weight: bold;

    border-radius: 5px;
    transition: 0.3s;
}

.botao:hover {
    background-color: #ccc;
    transform: scale(1.05);
}

/* SEÇÃO DE PRODUTOS */

.produtos {
    padding: 70px 7%;
}

.produtos h2 {
    text-align: center;
    font-size: 32px;
    margin-bottom: 12px;
}

.subtitulo {
    text-align: center;
    color: #777;
    margin-bottom: 40px;
}

/* GRID */

.container-produtos {
    display: grid;

    grid-template-columns: repeat(
        auto-fit,
        minmax(220px, 1fr)
    );

    gap: 25px;
}

/* CARDS */

.produto {
    background-color: white;

    padding: 18px;

    border-radius: 10px;
    text-align: center;

    box-shadow: 0 3px 12px rgba(0,0,0,0.08);

    transition: 0.3s;
}

.produto:hover {
    transform: translateY(-8px);

    box-shadow: 0 8px 20px rgba(0,0,0,0.15);
}

/* IMAGENS */

.produto img {
    width: 100%;
    height: 220px;

    object-fit: cover;

    border-radius: 8px;
}

/* INFORMAÇÕES */

.produto h3 {
    font-size: 20px;
    margin-top: 18px;
}

.categoria {
    color: #888;
    margin: 8px 0;
}

.preco {
    font-size: 21px;
    font-weight: bold;

    margin: 15px 0;
}

/* BOTÃO DE COMPRA */

.produto button {
    width: 100%;

    background-color: #111;
    color: white;

    border: none;
    border-radius: 5px;

    padding: 13px;

    font-size: 15px;
    cursor: pointer;

    transition: 0.3s;
}

.produto button:hover {
    background-color: #555;
}

/* PROMOÇÕES */

.promocoes {
    background-color: #111;
    color: white;

    text-align: center;

    padding: 70px 20px;
}

.promocoes h2 {
    font-size: 32px;
    margin-bottom: 15px;
}

.promocoes p {
    margin-bottom: 25px;
    color: #ccc;
}

/* RODAPÉ */

footer {
    background-color: #080808;
    color: white;

    text-align: center;
    padding: 35px 20px;
}

footer h2 {
    margin-bottom: 15px;
}

footer p {
    margin: 10px 0;
    color: #aaa;
    font-size: 14px;
}

/* RESPONSIVIDADE */

@media (max-width: 768px) {

    header {
        flex-direction: column;
        text-align: center;
    }

    nav {
        justify-content: center;
        flex-wrap: wrap;
        gap: 15px;
    }

    .banner h2 {
        font-size: 32px;
    }

    .banner p {
        font-size: 16px;
    }

    .produtos {
        padding: 45px 5%;
    }
}

@media (max-width: 480px) {

    header h1 {
        font-size: 21px;
    }

    nav a {
        font-size: 13px;
    }

    .banner h2 {
        font-size: 27px;
    }

    .container-produtos {
        grid-template-columns: 1fr;
    }
}