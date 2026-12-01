* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: Arial, sans-serif;
    background-color: #121212;
    color: white;
}

header {
    background-color: #172554;
    text-align: center;
    padding: 35px;
}

header h1 {
    font-size: 35px;
    margin-bottom: 10px;
}

nav {
    background-color: #1e293b;
    padding: 15px;
    text-align: center;
}

nav a {
    color: white;
    text-decoration: none;
    margin: 15px;
    font-weight: bold;
}

nav a:hover {
    color: #38bdf8;
}

main {
    display: flex;
    gap: 20px;
    padding: 25px;
    flex-wrap: wrap;
}

.conteudo {
    flex: 2;
    background-color: #1e293b;
    padding: 25px;
    border-radius: 12px;
}

aside {
    flex: 1;
    min-width: 250px;
    background-color: #1e293b;
    padding: 25px;
    border-radius: 12px;
}

h2, h3 {
    color: #38bdf8;
    margin-bottom: 15px;
}

p {
    line-height: 1.6;
    margin-bottom: 15px;
}

.galeria {
    display: flex;
    flex-direction: column;
    gap: 15px;
}

.galeria img {
    width: 100%;
    border-radius: 10px;
    border: 2px solid #38bdf8;
}

.galeria img.selecionada {
    border: 4px solid yellow;
    transform: scale(1.03);
}

footer {
    background-color: #172554;
    text-align: center;
    padding: 20px;
    margin-top: 20px;
}

@media (max-width: 600px) {
    main {
        flex-direction: column;
    }

    nav a {
        margin: 8px;
    }
}