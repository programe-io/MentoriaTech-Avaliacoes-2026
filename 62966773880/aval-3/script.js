// =================================
// JAVASCRIPT - MEU SITE PROFISSIONAL
// =================================


// 1. MENSAGEM DE BOAS-VINDAS
window.addEventListener("load", function() {
    console.log("Bem-vindo ao meu site! 🚀");
});


// 2. BOTÃO PRINCIPAL
function mensagem() {
    alert("Seja bem-vindo ao meu site! 😎");
}


// 3. RELÓGIO DIGITAL
function atualizarRelogio() {
    const agora = new Date();

    const horario = agora.toLocaleTimeString("pt-BR");

    const relogio = document.getElementById("relogio");

    if (relogio) {
        relogio.textContent = horario;
    }
}

setInterval(atualizarRelogio, 1000);

atualizarRelogio();


// 4. ANIMAÇÃO DOS CARTÕES
const cartoes = document.querySelectorAll(".card");

cartoes.forEach(function(cartao) {

    cartao.addEventListener("mouseenter", function() {
        cartao.style.borderColor = "#00eaff";
    });

    cartao.addEventListener("mouseleave", function() {
        cartao.style.borderColor = "#00eaff50";
    });

});


// 5. MENU INTERATIVO
const links = document.querySelectorAll("nav a");

links.forEach(function(link) {

    link.addEventListener("click", function() {
        console.log("Você acessou: " + link.textContent);
    });

});


// 6. BOTÃO VOLTAR AO TOPO
const voltarTopo = document.createElement("button");

voltarTopo.textContent = "⬆ Voltar ao topo";

voltarTopo.style.position = "fixed";
voltarTopo.style.bottom = "20px";
voltarTopo.style.right = "20px";
voltarTopo.style.zIndex = "1000";
voltarTopo.style.display = "none";

document.body.appendChild(voltarTopo);

window.addEventListener("scroll", function() {

    if (window.scrollY > 300) {
        voltarTopo.style.display = "block";
    } else {
        voltarTopo.style.display = "none";
    }

});

voltarTopo.addEventListener("click", function() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// 7. ANO AUTOMÁTICO NO RODAPÉ
const rodape = document.querySelector("footer p");

if (rodape) {
    rodape.textContent =
        "© " + new Date().getFullYear() +
        " Meu Site - Criado com tecnologia.";
}


// 8. FINALIZAÇÃO
console.log("Todos os recursos foram carregados!");