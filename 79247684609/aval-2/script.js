function mostrarMensagem() {

    const mensagens = [
        "💧 Não esqueça de beber água durante o dia!",
        "🍎 Comer frutas pode ajudar a deixar sua alimentação mais variada.",
        "🥦 Inclua verduras e legumes nas suas refeições.",
        "🍽️ Procure manter uma alimentação equilibrada.",
        "🏃 Uma boa alimentação combinada com atividade física ajuda no bem-estar."
    ];

    const numero = Math.floor(Math.random() * mensagens.length);

    document.getElementById("mensagem").textContent = mensagens[numero];
}