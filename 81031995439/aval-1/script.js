
function explorar() {
    document.getElementById("galeria").scrollIntoView({
        behavior: "smooth"
    });

    alert("Bem-vindo à nossa galeria de paisagens!");
}

const tema = document.getElementById("tema");

tema.addEventListener("click", function() {
    document.body.classList.toggle("escuro");

    if (document.body.classList.contains("escuro")) {
        tema.textContent = "☀️";
    } else {
        tema.textContent = "🌙";
    }
});
