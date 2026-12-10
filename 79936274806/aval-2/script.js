
// ===== MODO CLARO E ESCURO =====

const botaoTema = document.getElementById("theme-toggle");

botaoTema.addEventListener("click", function () {
    document.body.classList.toggle("light");

    if (document.body.classList.contains("light")) {
        botaoTema.textContent = "🌙 Modo escuro";
    } else {
        botaoTema.textContent = "☀️ Modo claro";
    }
});


// ===== MENSAGEM DE CONTATO =====

function contato() {
    const nome = prompt("Olá! Qual é o seu nome?");

    if (nome && nome.trim() !== "") {
        alert("Olá, " + nome + "! Obrigado por visitar o blog do Marcos Henrique!");
    } else {
        alert("Você não digitou seu nome. Tente novamente!");
    }
}


// ===== ANIMAÇÃO AO ROLAR A PÁGINA =====

const elementos = document.querySelectorAll(
    "section, .projeto, .hero"
);

const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
            entrada.target.classList.add("visivel");
        }
    });
}, {
    threshold: 0.15
});

elementos.forEach((elemento) => {
    elemento.classList.add("revelar");
    observador.observe(elemento);
});


// ===== ANO AUTOMÁTICO NO RODAPÉ =====

const ano = document.getElementById("ano");

if (ano) {
    ano.textContent = new Date().getFullYear();
}


// ===== MENSAGEM DE BOAS-VINDAS =====

console.log("Bem-vindo ao blog de Marcos Henrique!");
console.log("Tecnologia, criatividade e inovação!");
