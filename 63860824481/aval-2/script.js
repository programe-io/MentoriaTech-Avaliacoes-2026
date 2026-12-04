// Mensagem ao clicar no botão
function conhecerPersonagens() {
    document.getElementById("personagens").scrollIntoView({
        behavior: "smooth"
    });
}

// Efeito de entrada nos personagens
const cards = document.querySelectorAll(".card");

const observador = new IntersectionObserver((elementos) => {
    elementos.forEach((elemento) => {
        if (elemento.isIntersecting) {
            elemento.target.classList.add("aparecer");
        }
    });
}, {
    threshold: 0.2
});

cards.forEach((card) => {
    observador.observe(card);
});

// Mensagem de boas-vindas
window.addEventListener("load", () => {
    console.log("Bem-vindo ao mundo de GTA 6!");
});

// Botão para mudar o tema
function mudarTema() {
    document.body.classList.toggle("tema-claro");
}
.cards {
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
    gap: 25px;
    padding: 20px;
}

.card {
    width: 260px;
    background: #28203c;
    border-radius: 15px;
    overflow: hidden;
    text-align: center;
    transition: 0.4s;
}

.card img {
    width: 100%;
    height: 320px;
    object-fit: cover;
    display: block;
}

.card:hover {
    transform: scale(1.05);
    box-shadow: 0 0 20px #ff4fa3;
}

.card h3 {
    color: #ff65b5;
    margin: 15px;
}

.card p {
    padding: 0 15px 20px;
}