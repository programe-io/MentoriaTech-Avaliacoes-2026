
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
    background: #f8f7fc;
    color: #29243a;
}

/* CABEÇALHO */

.topo {
    background: white;
    height: 75px;
    padding: 0 8%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    box-shadow: 0 3px 15px #0001;
    position: sticky;
    top: 0;
    z-index: 10;
}

.topo h1 {
    color: #8145d8;
    font-size: 27px;
}

.topo input {
    width: 250px;
    padding: 12px;
    border: none;
    border-radius: 10px;
    background: #f0edf7;
    outline: none;
}

.topo nav a {
    text-decoration: none;
    font-size: 23px;
    margin-left: 20px;
    transition: .3s;
}

.topo nav a:hover {
    transform: scale(1.2);
}

/* PERFIL */

main {
    max-width: 1050px;
    margin: auto;
}

.perfil {
    display: flex;
    align-items: center;
    gap: 60px;
    padding: 55px 30px;
}

.avatar {
    width: 150px;
    height: 150px;
    border-radius: 50%;
    background: linear-gradient(135deg, #a46be9, #5c35a5);
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 65px;
    color: white;
    box-shadow: 0 5px 20px #8145d855;
}

.dados h2 {
    font-size: 25px;
    margin-bottom: 20px;
}

.estatisticas {
    display: flex;
    gap: 30px;
    margin-bottom: 22px;
}

.biografia {
    line-height: 1.8;
}

/* DESTAQUES */

.destaques {
    display: flex;
    gap: 45px;
    padding: 20px 30px 45px;
}

.destaque {
    text-align: center;
}

.destaque span {
    width: 75px;
    height: 75px;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 3px solid #a46be9;
    border-radius: 50%;
    font-size: 32px;
    background: white;
    transition: .3s;
}

.destaque span:hover {
    transform: scale(1.12) rotate(8deg);
}

.destaque p {
    margin-top: 10px;
}

/* GALERIA */

#galeria {
    padding: 30px;
}

.titulo {
    text-align: center;
    margin-bottom: 35px;
}

.titulo h2 {
    color: #8145d8;
    font-size: 30px;
    margin-bottom: 10px;
}

.galeria {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 22px;
}

.card {
    background: white;
    border-radius: 15px;
    overflow: hidden;
    box-shadow: 0 5px 20px #0001;
    transition: .4s;
}

.card:hover {
    transform: translateY(-10px);
    box-shadow: 0 12px 25px #8145d833;
}

.card img {
    width: 100%;
    height: 230px;
    object-fit: cover;
    transition: .5s;
}

.card:hover img {
    transform: scale(1.05);
}

.descricao {
    padding: 18px;
    line-height: 1.8;
}

.descricao h3 {
    color: #8145d8;
}

.descricao span {
    color: #e84370;
    font-weight: bold;
}

/* COMUNIDADE */

.artistas {
    text-align: center;
    padding: 70px 25px;
    line-height: 2;
}

.artistas h2 {
    color: #8145d8;
    margin-bottom: 15px;
}

/* RODAPÉ */

footer {
    background: #32234b;
    color: white;
    text-align: center;
    padding: 35px;
    line-height: 2;
}

/* RESPONSIVIDADE */

@media(max-width: 700px) {

    .topo {
        padding: 12px;
        height: auto;
        flex-wrap: wrap;
        gap: 15px;
    }

    .topo input {
        width: 100%;
        order: 3;
    }

    .perfil {
        gap: 20px;
        padding: 30px 15px;
    }

    .avatar {
        width: 90px;
        height: 90px;
        font-size: 40px;
    }

    .estatisticas {
        gap: 12px;
        font-size: 12px;
        flex-wrap: wrap;
    }

    .destaques {
        justify-content: center;
        gap: 20px;
        flex-wrap: wrap;
    }

    .galeria {
        grid-template-columns: repeat(2, 1fr);
        gap: 10px;
    }

    .card img {
        height: 160px;
    }
}

@media(max-width: 400px) {
    .galeria {
        grid-template-columns: 1fr;
    }
}
