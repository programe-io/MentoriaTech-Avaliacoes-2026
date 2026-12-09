
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: Arial, sans-serif;
    background: linear-gradient(135deg, #141e30, #243b55);
    min-height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
    color: white;
}

.container {
    text-align: center;
    padding: 30px;
}

h1 {
    font-size: 40px;
    color: #ffd700;
    margin-bottom: 10px;
}

h2 {
    margin: 20px;
}

.tabuleiro {
    display: grid;
    grid-template-columns: 130px 130px;
    gap: 15px;
    justify-content: center;
    margin: 30px auto;
}

.cor {
    width: 130px;
    height: 130px;
    border: 4px solid white;
    border-radius: 20px;
    cursor: pointer;
    transition: 0.2s;
}

.verde {
    background: #16a34a;
}

.vermelho {
    background: #dc2626;
}

.amarelo {
    background: #eab308;
}

.azul {
    background: #2563eb;
}

.cor.acesa {
    filter: brightness(1.8);
    transform: scale(1.08);
}

#mensagem {
    margin: 20px;
    font-size: 18px;
}

#iniciar {
    padding: 15px 30px;
    background: #ffd700;
    color: #222;
    border: none;
    border-radius: 10px;
    font-size: 17px;
    font-weight: bold;
    cursor: pointer;
}

#iniciar:hover {
    background: orange;
}

button:disabled {
    cursor: not-allowed;
}
