javascript

```javascript
// CONFIGURAÇÕES GERAIS
document.addEventListener("DOMContentLoaded", () => {

    // ANIMAÇÃO DE ENTRADA
    const elementos = document.querySelectorAll(".card, section, header");

    elementos.forEach((elemento, index) => {
        elemento.style.opacity = "0";
        elemento.style.transform = "translateY(20px)";

        setTimeout(() => {
            elemento.style.transition = "all 0.6s ease";
            elemento.style.opacity = "1";
            elemento.style.transform = "translateY(0)";
        }, index * 150);
    });

    // BOTÕES
    document.querySelectorAll("button").forEach(botao => {
        botao.addEventListener("click", () => {
            botao.style.transform = "scale(0.95)";

            setTimeout(() => {
                botao.style.transform = "scale(1)";
            }, 150);
        });
    });

    // MENU RESPONSIVO
    const menu = document.querySelector("nav");
    const menuBotao = document.querySelector(".menu-toggle");

    if (menu && menuBotao) {
        menuBotao.addEventListener("click", () => {
            menu.classList.toggle("active");
        });
    }

    // MODO ESCURO E CLARO
    const temaBotao = document.querySelector("#tema");

    if (temaBotao) {
        temaBotao.addEventListener("click", () => {
            document.body.classList.toggle("light-mode");

            temaBotao.textContent =
                document.body.classList.contains("light-mode")
                ? "Modo Escuro"
                : "Modo Claro";
        });
    }

    // FORMULÁRIO
    const formulario = document.querySelector("form");

    if (formulario) {
        formulario.addEventListener("submit", (evento) => {
            evento.preventDefault();

            const dados = new FormData(formulario);
            const valores = Object.fromEntries(dados.entries());

            console.log("Dados enviados:", valores);

            alert("Formulário enviado com sucesso!");
            formulario.reset();
        });
    }

    // EFEITO DE DIGITAÇÃO
    const texto = document.querySelector(".typing");

    if (texto) {
        const mensagem = texto.textContent;
        texto.textContent = "";

        let indice = 0;

        function digitar() {
            if (indice < mensagem.length) {
                texto.textContent += mensagem.charAt(indice);
                indice++;
                setTimeout(digitar, 80);
            }
        }

        digitar();
    }

    // VOLTAR AO TOPO
    const voltarTopo = document.querySelector("#voltar-topo");

    if (voltarTopo) {
        voltarTopo.addEventListener("click", () => {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }

    // ANIMAÇÃO AO ROLAR A PÁGINA
    const observador = new IntersectionObserver((entradas) => {
        entradas.forEach(entrada => {
            if (entrada.isIntersecting) {
                entrada.target.classList.add("visivel");
            }
        });
    }, {
        threshold: 0.15
    });

    document.querySelectorAll(".animar").forEach(elemento => {
        observador.observe(elemento);
    });

});
```