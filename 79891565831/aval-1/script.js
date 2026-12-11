* {
    box-sizing: border-box;
}

body {
    font-family: Arial, sans-serif;
    background: #f6f7f9;
    color: #333;
    margin: 0;
}

header {
    background: #176b53;
    color: white;
    padding: 20px;
    text-align: center;
}

nav {
    display: flex;
    justify-content: center;
    align-items: center;
    flex-wrap: wrap;
    gap: 20px;
}

nav a {
    color: white;
    text-decoration: none;
}

.hero {
    background: #e6f3eb;
    color: #333;
    text-align: center;
    padding: 60px 20px;
}

.hero h1 {
    font-size: 36px;
}

.hero a {
    display: inline-block;
    background: #176b53;
    color: white;
    padding: 12px 20px;
    border-radius: 6px;
    text-decoration: none;
}

main {
    max-width: 1100px;
    margin: auto;
    padding: 25px;
}

input {
    width: 100%;
    padding: 12px;
    border: 1px solid #ccc;
    border-radius: 6px;
    margin-bottom: 25px;
}

#artigos {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 20px;
}

article {
    background: white;
    width: 320px;
    max-width: 100%;
    padding: 15px;
    border-radius: 10px;
    box-shadow: 0 3px 10px #0002;
}

article img {
    width: 100%;
    height: 180px;
    object-fit: cover;
    border-radius: 8px;
}

button {
    background: #176b53;
    color: white;
    border: none;
    padding: 10px 15px;
    border-radius: 5px;
    cursor: pointer;
}

button:hover {
    opacity: 0.8;
}

header button {
    background: #333;
}

#sobre {
    background: white;
    padding: 25px;
    margin-top: 30px;
    border-radius: 10px;
    text-align: center;
}

footer {
    background: #104b3b;
    color: white;
    text-align: center;
    padding: 25px;
}

/* Modo escuro */

.escuro {
    background: #181818;
    color: white;
}

.escuro article,
.escuro #sobre {
    background: #303030;
}

[hidden] {
    display: none !important;
}

/* Adaptação para celular */

@media (max-width: 600px) {
    article {
        width: 100%;
    }

    .hero h1 {
        font-size: 26px;
    }
}