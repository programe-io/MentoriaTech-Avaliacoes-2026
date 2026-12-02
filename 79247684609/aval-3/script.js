function mostrarMensagem() {

    const mensagens = [
        "📚 Estude um pouco todos os dias para manter o conteúdo em dia!",
        "🧠 Tente entender o conteúdo em vez de apenas decorá-lo.",
        "📝 Fazer resumos pode ajudar na revisão.",
        "⏰ Organize seu tempo para evitar estudar tudo de última hora.",
        "🎯 Defina pequenas metas para cada sessão de estudo."
    ];

    const numero = Math.floor(Math.random() * mensagens.length);

    document.getElementById("mensagem").textContent = mensagens[numero];
}