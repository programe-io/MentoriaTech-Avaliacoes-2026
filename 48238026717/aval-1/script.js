
// 1. Mensagem de boas-vindas
window.addEventListener("load", function () {
    alert("Seja bem-vindo(a) ao meu portfólio pessoal!");
});

// 2. Criar relógio digital
const relogio = document.createElement("div");
relogio.id = "relogio";
relogio.style.textAlign = "center";
relogio.style.padding = "10px";
relogio.style.fontWeight = "bold";
relogio.style.color = "#4057a8";

document.querySelector(".menu").after(relogio);

function atualizarRelogio() {
    const agora = new Date();
    relogio.textContent = "Horário atual: " +
        agora.toLocaleTimeString("pt-BR");
}

setInterval(atualizarRelogio, 1000);
atualizarRelogio();

// 3. Criar botão de modo escuro
const botaoTema = document.createElement("button");
botaoTema.textContent = "🌙 Modo escuro";
botaoTema.style.padding = "10px";
botaoTema.style.margin = "10px";
botaoTema.style.cursor = "pointer";
botaoTema.style.borderRadius = "8px";
botaoTema.style.border = "none";

document.querySelector(".menu").appendChild(botaoTema);

let modoEscuro = false;

botaoTema.addEventListener("click", function () {
    modoEscuro = !modoEscuro;

    if (modoEscuro) {
        document.body.style.backgroundColor = "#182033";
        document.body.style.color = "#ffffff";

        document.querySelectorAll(".cartao").forEach(function (cartao) {
            cartao.style.backgroundColor = "#263247";
            cartao.style.color = "#ffffff";
        });

        botaoTema.textContent = "☀️ Modo claro";
    } else {
        document.body.style.backgroundColor = "";
        document.body.style.color = "";

        document.querySelectorAll(".cartao").forEach(function (cartao) {
            cartao.style.backgroundColor = "";
            cartao.style.color = "";
        });

        botaoTema.textContent = "🌙 Modo escuro";
    }
});

// 4. Animação dos cartões
document.querySelectorAll(".cartao").forEach(function (cartao, indice) {
    cartao.style.opacity = "0";
    cartao.style.transform = "translateY(20px)";
    cartao.style.transition = "opacity 0.8s ease, transform 0.8s ease";

    setTimeout(function () {
        cartao.style.opacity = "1";
        cartao.style.transform = "translateY(0)";
    }, 300 * (indice + 1));
});

// 5. Botão voltar ao topo
const voltarTopo = document.createElement("button");

voltarTopo.textContent = "⬆ Voltar ao topo";
voltarTopo.style.position = "fixed";
voltarTopo.style.bottom = "50px";
voltarTopo.style.right = "15px";
voltarTopo.style.padding = "10px";
voltarTopo.style.backgroundColor = "#4057a8";
voltarTopo.style.color = "white";
voltarTopo.style.border = "none";
voltarTopo.style.borderRadius = "8px";
voltarTopo.style.cursor = "pointer";
voltarTopo.style.display = "none";
voltarTopo.style.zIndex = "10";

document.body.appendChild(voltarTopo);

window.addEventListener("scroll", function () {
    if (window.scrollY > 200) {
        voltarTopo.style.display = "block";
    } else {
        voltarTopo.style.display = "none";
    }
});

voltarTopo.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// 6. Interação com o botão de site favorito
const botaoFavorito = document.querySelector(".botao");

botaoFavorito.addEventListener("click", function () {
    alert("Obrigado por visitar meu portfólio! Espero que goste do meu site favorito!");
});

console.log("JavaScript carregado com sucesso!");