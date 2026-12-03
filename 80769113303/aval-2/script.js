
/* CONFIGURAÇÕES GERAIS */

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

html {
    scroll-behavior: smooth;
}

body {
    font-family: Arial, Helvetica, sans-serif;
    background: #10101a;
    color: #ffffff;
    line-height: 1.6;
}

/* CABEÇALHO */

.cabecalho {
    background: linear-gradient(135deg, #171329, #30205a);
    padding: 30px 8%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 20px;
    border-bottom: 3px solid #8b5cf6;
}

.logo h1 {
    font-size: 30px;
    color: #a78bfa;
}

.logo p {
    color: #cccccc;
    font-size: 14px;
}

nav {
    display: flex;
    gap: 25px;
    flex-wrap: wrap;
}

nav a {
    text-decoration: none;
    color: white;
    font-weight: bold;
    transition: 0.3s;
}

nav a:hover {
    color: #a78bfa;
}

/* CONTEÚDO */

.container {
    width: 85%;
    max-width: 1200px;
    margin: 40px auto;
    display: grid;
    grid-template-columns: 280px 1fr;
    gap: 30px;
    align-items: start;
}

/* BARRA LATERAL */

.sidebar {
    display: flex;
    flex-direction: column;
    gap: 25px;
}

.sobre,
.galeria {
    background: #1c1c2b;
    padding: 25px;
    border-radius: 12px;
    border: 1px solid #34344b;
}

.sidebar h2 {
    color: #a78bfa;
    margin-bottom: 15px;
    border-bottom: 2px solid #8b5cf6;
    padding-bottom: 8px;
}

.sobre {
    text-align: center;
}

.sobre img {
    width: 130px;
    height: 130px;
    object-fit: cover;
    border-radius: 50%;
    border: 4px solid #8b5cf6;
    margin: 15px 0;
}

.sobre h3 {
    color: #c4b5fd;
    margin-bottom: 8px;
}

.sobre p,
.galeria p {
    color: #bbbbbb;
}

/* GALERIA */

.fotos {
    display: grid;
    grid-template-columns: 1fr;
    gap: 12px;
    margin-top: 15px;
}

.fotos img {
    width: 100%;
    height: 130px;
    object-fit: cover;
    border-radius: 8px;
    transition: 0.3s;
}

.fotos img:hover {
    transform: scale(1.04);
}

/* NOTÍCIAS */

.noticias {
    display: flex;
    flex-direction: column;
    gap: 25px;
}

.post {
    background: #1c1c2b;
    border-radius: 12px;
    overflow: hidden;
    border: 1px solid #34344b;
    transition: 0.3s;
}

.post:hover {
    transform: translateY(-5px);
    border-color: #8b5cf6;
    box-shadow: 0 8px 25px #00000055;
}

.capa {
    width: 100%;
    height: 280px;
    object-fit: cover;
    display: block;
}

.conteudo-post {
    padding: 25px;
}

.categoria {
    display: inline-block;
    background: #6d28d9;
    color: white;
    font-size: 12px;
    font-weight: bold;
    padding: 5px 12px;
    border-radius: 20px;
    margin-bottom: 10px;
}

.post h2 {
    color: #ffffff;
    font-size: 23px;
    margin-bottom: 8px;
}

.post small {
    color: #a78bfa;
    display: block;
    margin-bottom: 18px;
}

.post p {
    color: #cccccc;
    margin-bottom: 15px;
    text-align: justify;
}

/* BOTÃO LEIA MAIS */

.ler-mais {
    display: inline-block;
    margin-top: 10px;
    padding: 10px 20px;
    background: #7c3aed;
    color: white;
    text-decoration: none;
    border-radius: 6px;
    font-weight: bold;
    transition: 0.3s;
}

.ler-mais:hover {
    background: #a78bfa;
    color: #171329;
}

/* RODAPÉ */

footer {
    background: #171329;
    border-top: 3px solid #8b5cf6;
    text-align: center;
    padding: 30px 15px;
    color: #bbbbbb;
    margin-top: 50px;
}

footer p {
    margin: 5px;
}

/* RESPONSIVIDADE */

@media (max-width: 850px) {

    .container {
        grid-template-columns: 1fr;
        width: 90%;
    }

    .sidebar {
        display: grid;
        grid-template-columns: 1fr 1fr;
    }

    .fotos {
        grid-template-columns: 1fr;
    }
}

@media (max-width: 600px) {

    .cabecalho {
        flex-direction: column;
        text-align: center;
    }

    .logo h1 {
        font-size: 24px;
    }

    nav {
        justify-content: center;
        gap: 15px;
    }

    .container {
        width: 92%;
        margin: 25px auto;
    }

    .sidebar {
        grid-template-columns: 1fr;
    }

    .capa {
        height: 200px;
    }

    .post h2 {
        font-size: 20px;
    }

    .conteudo-post {
        padding: 18px;
    }
}
