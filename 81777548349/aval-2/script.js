function mostrarDica() {

    const dicas = [
        "💧 Beba bastante água para ajudar na hidratação do organismo.",
        "🧴 Use produtos que sejam adequados para as necessidades do seu cabelo.",
        "🔥 Evite usar fontes de calor em excesso nos fios.",
        "🪮 Desembarace os cabelos com cuidado para evitar quebra.",
        "✨ Mantenha uma rotina de cuidados para deixar os fios mais bonitos."
    ];

    const numero = Math.floor(Math.random() * dicas.length);

    document.getElementById("mensagem").textContent = dicas[numero];
}