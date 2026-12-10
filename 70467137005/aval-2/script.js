
const jumento = document.querySelector(".jumento");
const pizza = document.querySelector(".pizza");
const fala = document.querySelector(".fala");
const titulo = document.querySelector("h2");

let pizzasComidas = 0;

const frases = [
    "NHAC NHAC! QUE DELÍCIA! 🍕",
    "EU AMO PIZZA!!! 🤤",
    "CADÊ MAIS PIZZA?!",
    "ESSA É A MELHOR PIZZA DO MUNDO!",
    "HI-HO-HO! MAIS UMA FATIA!"
];

pizza.addEventListener("click", () => {
    pizzasComidas++;

    fala.textContent = frases[
        Math.floor(Math.random() * frases.length)
    ];

    titulo.textContent = `Pizzas comidas: ${pizzasComidas} 🍕`;

    pizza.textContent = "😋";

    jumento.style.transform = "scale(1.3)";

    setTimeout(() => {
        pizza.textContent = "🍕";
        jumento.style.transform = "";
    }, 500);
});

jumento.addEventListener("click", () => {
    fala.textContent = "HI-HO-HO! NÃO PARE DE ME DAR PIZZA!";
});
