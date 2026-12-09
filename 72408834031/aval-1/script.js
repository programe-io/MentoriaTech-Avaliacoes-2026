
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    background: #080d19;
    color: white;
    font-family: Arial, sans-serif;
    text-align: center;
}

header {
    padding: 25px;
    background: linear-gradient(90deg, #101a36, #182c57);
}

header h1 {
    color: #38aaff;
    font-size: 32px;
    text-shadow: 0 0 15px #008cff;
}

header p {
    margin-top: 10px;
    color: #b9d8ff;
}

main {
    width: 95%;
    max-width: 950px;
    margin: 25px auto;
}

.painel {
    display: flex;
    justify-content: space-around;
    flex-wrap: wrap;
    gap: 15px;
    padding: 18px;
    margin-bottom: 15px;
    background: #17233c;
    border: 1px solid #2779c9;
    border-radius: 12px;
}

.painel span {
    font-size: 17px;
}

#jogo {
    width: 100%;
    background: #101b29;
    border: 3px solid #2789d8;
    border-radius: 12px;
    box-shadow: 0 0 25px #0066aa;
}

#mensagem {
    padding: 18px;
    color: #65c5ff;
    font-size: 18px;
}

button {
    background: #087ed0;
    color: white;
    border: none;
    padding: 15px 30px;
    border-radius: 8px;
    font-size: 17px;
    font-weight: bold;
    cursor: pointer;
}

button:hover {
    background: #159fff;
    transform: scale(1.04);
}

.controles {
    margin: 20px;
    color: #a9b8cc;
}

footer {
    padding: 20px;
    background: #101a2c;
    color: #8294ad;
}

@media (max-width: 600px) {
    header h1 {
        font-size: 23px;
    }

    .painel span {
        font-size: 14px;
    }
}

