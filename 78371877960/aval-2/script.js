function escolherFilme() {

    const filmes = [
        "🎬 Hoje é um ótimo dia para assistir a um filme de aventura!",
        "😂 Que tal uma boa comédia para dar algumas risadas?",
        "👻 Se você gosta de emoção, escolha um filme de terror!",
        "❤️ Um romance pode ser perfeito para a sessão de hoje!",
        "🚀 Experimente um filme de ficção científica e viaje para outro mundo!",
        "🎭 Que tal um drama para assistir uma história emocionante?"
    ];

    const numero = Math.floor(Math.random() * filmes.length);

    document.getElementById("filmeEscolhido").textContent = filmes[numero];
}