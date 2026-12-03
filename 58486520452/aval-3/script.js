function mostrarCuriosidade() {

    let curiosidades = [
        "A internet conecta computadores do mundo inteiro!",
        "O HTML organiza o conteúdo das páginas.",
        "O CSS controla a aparência dos sites.",
        "O JavaScript permite criar interatividade."
    ];

    let numero = Math.floor(Math.random() * curiosidades.length);

    document.getElementById("mensagem").textContent =
        curiosidades[numero];
}