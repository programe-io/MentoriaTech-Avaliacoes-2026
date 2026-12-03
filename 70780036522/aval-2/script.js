
// Imagens do sistema
const imagens = [
    {
        url: "https://cloudfront-us-east-1.images.arcpublishing.com/estadao/7UVDVBU5FVNNVMXTWUJZJXXQAM.png",
        descricao: "Imagem ilustrativa 1"
    },
    {
        url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTod5VHnRF61UhB0FUYlwPmV3-ZFFXZDbJ1UWjNwpvrjQ&s",
        descricao: "Imagem ilustrativa 2"
    }
];

// Criar galeria de imagens
function adicionarImagens() {
    const galeria = document.getElementById("galeria");

    imagens.forEach(imagem => {
        const img = document.createElement("img");

        img.src = imagem.url;
        img.alt = imagem.descricao;
        img.className = "imagem-sistema";

        galeria.appendChild(img);
    });
}

// Executar ao carregar a página
adicionarImagens();
