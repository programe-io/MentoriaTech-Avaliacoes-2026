const seguir = document.getElementById("seguir");

let seguindo = false;

seguir.addEventListener("click", () => {
    seguindo = !seguindo;

        seguir.textContent = seguindo ? "Seguindo" : "Seguir";
            seguir.style.background = seguindo ? "#444" : "#e1306c";
            });