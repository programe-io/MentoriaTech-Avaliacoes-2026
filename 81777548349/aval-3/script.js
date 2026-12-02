function mostrarEstilo() {

    const estilos = [
        "🌸 Seu estilo pode ser: unhas delicadas com tons claros!",
        "✨ Seu estilo pode ser: unhas com glitter para um visual glamouroso!",
        "🎨 Seu estilo pode ser: unhas decoradas com desenhos criativos!",
        "🤍 Seu estilo pode ser: uma francesinha clássica e elegante!",
        "💜 Seu estilo pode ser: unhas lilás com detalhes dourados!"
    ];

    const numero = Math.floor(Math.random() * estilos.length);

    document.getElementById("resultado").textContent = estilos[numero];
}