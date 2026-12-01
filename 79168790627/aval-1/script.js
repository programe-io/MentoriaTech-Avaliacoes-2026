
function mudarCor() {
    const cores = [
        "#111827",
        "#ff0000",
        "#008000",
        "#800080",
        "#ff8800"
    ];

    const corAleatoria = Math.floor(
        Math.random() * cores.length
    );

    document.body.style.backgroundColor =
        cores[corAleatoria];
}
