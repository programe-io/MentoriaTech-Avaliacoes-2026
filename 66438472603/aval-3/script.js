
// Mensagem de boas-vindas
window.addEventListener("load", function() {
    console.log("Bem-vindo ao site do CR7!");

    alert("Bem-vindo ao mundo de Cristiano Ronaldo! ⚽");
\});

// Efeito nos cards
const cards = document.querySelectorAll(".card");

cards.forEach(card => {
    card.addEventListener("click", function() {
        this.classList.toggle("selecionado");
    \});
\});

// Animação ao rolar a página
const secoes = document.querySelectorAll("section");

const observador = new IntersectionObserver((entradas) => {
    entradas.forEach(entrada => {
        if (entrada.isIntersecting) {
            entrada.target.classList.add("aparecer");
        \}
    \});
\});

secoes.forEach(secao => {
    observador.observe(secao);
\});

// Botão de voltar ao topo
const topo = document.createElement("button");

topo.innerText = "↑";
topo.classList.add("voltar-topo");

document.body.appendChild(topo);

window.addEventListener("scroll", function() {
    if (window.scrollY > 300) {
        topo.style.display = "block";
    \} else {
        topo.style.display = "none";
    \}
\});

topo.addEventListener("click", function() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    \});
\});$0