function sortearCarta() {

    const cartas = [
        "⚔️ Você sorteou o Príncipe!",
        "🧙 Você sorteou o Mago!",
        "🐉 Você sorteou o Dragão Bebê!",
        "🗿 Você sorteou o Gigante!",
        "🏹 Você sorteou os Arqueiros!",
        "🔥 Você sorteou a Bola de Fogo!",
        "⚡ Você sorteou o Mago Elétrico!",
        "👑 Você sorteou o Rei!"
    ];

    const numero = Math.floor(Math.random() * cartas.length);

    document.getElementById("cartaSorteada").textContent = cartas[numero];
}