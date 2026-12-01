
function mostrarCuriosidade() {

    const curiosidades = [
        "🐱 Cada gato possui um nariz com padrões únicos!",
        "🐾 Os gatos usam o rabo para ajudar na comunicação.",
        "😺 Os gatos conseguem girar as orelhas para ouvir melhor.",
        "❤️ O ronronar pode acontecer quando o gato está relaxado.",
        "🐈 Os gatos são animais muito curiosos!"
    ];

    const numero = Math.floor(
        Math.random() * curiosidades.length
    );

    document.getElementById("resultado").textContent =
        curiosidades[numero];
}
