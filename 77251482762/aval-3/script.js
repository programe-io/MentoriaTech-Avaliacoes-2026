
/* CONFIGURAÇÃO GERAL */
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    scroll-behavior: smooth;
}

body {
    font-family: Arial, sans-serif;
    background: #0f0f1a;
    color: white;
}

/* CABEÇALHO */
header {
    background: #17172b;
    padding: 25px 8%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    box-shadow: 0 3px 15px #0005;
}

header h1 {
    color: #a970ff;
    font-size: 28px;
}

nav a {
    color: white;
    text-decoration: none;
    margin-left: 25px;
    transition: 0.3s;
}

nav a:hover {
    color: #a970ff;
}

/* INÍCIO */
.inicio {
    min-height: 500px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    text-align: center;
    padding: 40px 20px;
    background: linear-gradient(135deg, #32116b, #111127);
}

.inicio h2 {
    font-size: 45px;
    margin-bottom: 20px;
}

.inicio p {
    font-size: 18px;
    color: #ccc;
    margin-bottom: 30px;
}

/* BOTÃO */
.botao {
    background: #9147ff;
    color: white;
    text-decoration: none;
    padding: 15px 35px;
    border-radius: 30px;
    font-weight: bold;
    transition: 0.3s;
}

.botao:hover {
    background: #b78aff;
    transform: scale(1.08);
}

/* SOBRE */
.sobre {
    padding: 90px 20px;
    text-align: center;
}

.sobre h2 {
    color: #a970ff;
    font-size: 35px;
    margin-bottom: 20px;
}

.sobre p {
    color: #ccc;
    font-size: 18px;
    max-width: 600px;
    margin: auto;
    line-height: 1.7;
}

/* CONTATO */
.contato {
    background: #19192c;
    padding: 80px 20px;
    text-align: center;
}

.contato h2 {
    color: #a970ff;
    font-size: 35px;
    margin-bottom: 20px;
}

.contato p {
    margin-bottom: 25px;
    color: #ccc;
}

.contato a {
    color: white;
    background: #9147ff;
    padding: 13px 25px;
    border-radius: 25px;
    text-decoration: none;
    transition: 0.3s;
}

.contato a:hover {
    background: #b78aff;
}

/* RODAPÉ */
footer {
    background: #090910;
    padding: 25px;
    text-align: center;
    color: #888;
}

/* CELULARES */
@media (max-width: 600px) {
    header {
        flex-direction: column;
        gap: 20px;
    }

    nav a {
        margin: 0 8px;
        font-size: 14px;
    }

    .inicio h2 {
        font-size: 32px;
    }
}
