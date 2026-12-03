
function verAnime(nome) {
    const animes = {
        "Naruto": "Naruto conta a história de um jovem ninja que deseja ser reconhecido por todos.",
        "One Piece": "One Piece acompanha Monkey D. Luffy em sua jornada para encontrar o tesouro One Piece.",
        "Dragon Ball": "Dragon Ball acompanha Goku em suas aventuras e batalhas para proteger seus amigos.",
        "Demon Slayer": "Demon Slayer conta a história de Tanjiro, que luta contra demônios para salvar sua irmã."
    };

    alert(nome + "\n\n" + animes[nome]);
}

// Mensagem de boas-vindas
window.onload = function() {
    console.log("Bem-vindo ao Anime World!");
};
