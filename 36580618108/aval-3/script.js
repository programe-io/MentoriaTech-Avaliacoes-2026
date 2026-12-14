
// =====================================
// NEXUS - CENTRAL DIGITAL
// =====================================

// ELEMENTOS PRINCIPAIS

const sections = document.querySelectorAll(".section");
const menus = document.querySelectorAll(".menu");

// =====================================
// NAVEGAÇÃO ENTRE TELAS
// =====================================

function openSection(sectionName) {

    sections.forEach(section => {
        section.classList.remove("active");
    });

    menus.forEach(menu => {
        menu.classList.remove("active");
    });

    document.getElementById(sectionName).classList.add("active");

    const selectedMenu = document.querySelector(
        `.menu[data-section="${sectionName}"]`
    );

    if (selectedMenu) {
        selectedMenu.classList.add("active");
    }
}

menus.forEach(menu => {
    menu.addEventListener("click", () => {
        openSection(menu.dataset.section);
    });
});

document.querySelectorAll("[data-go]").forEach(button => {
    button.addEventListener("click", () => {
        openSection(button.dataset.go);
    });
});

// =====================================
// RELÓGIO DIGITAL
// =====================================

function updateClock() {

    const now = new Date();

    document.getElementById("clock").textContent =
        now.toLocaleTimeString("pt-BR");

    document.getElementById("date").textContent =
        now.toLocaleDateString("pt-BR", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        });
}

updateClock();
setInterval(updateClock, 1000);

// =====================================
// MODO CLARO E ESCURO
// =====================================

const themeButton = document.getElementById("themeButton");

if (localStorage.getItem("nexusTheme") === "light") {
    document.body.classList.add("light");
    themeButton.textContent = "☾";
}

themeButton.addEventListener("click", () => {

    document.body.classList.toggle("light");

    const isLight = document.body.classList.contains("light");

    themeButton.textContent = isLight ? "☾" : "☀";

    localStorage.setItem(
        "nexusTheme",
        isLight ? "light" : "dark"
    );
});

// =====================================
// FRASES INSPIRADORAS
// =====================================

const quotes = [
    "O futuro começa quando você decide criar.",
    "Grandes ideias nascem de pequenas atitudes.",
    "A criatividade é a inteligência se divertindo.",
    "Transforme seus pensamentos em realidade.",
    "Não espere oportunidades. Crie possibilidades.",
    "Seu próximo nível começa com uma decisão.",
    "A tecnologia é uma ferramenta. Sua mente é o limite."
];

document.getElementById("newQuote").addEventListener("click", () => {

    const random = Math.floor(Math.random() * quotes.length);

    document.getElementById("quote").textContent = quotes[random];

});

// =====================================
// GERADOR DE IDEIAS
// =====================================

const ideas = [
    "Crie uma rede social exclusiva para estudantes.",
    "Desenvolva um aplicativo de organização financeira.",
    "Crie uma plataforma de cursos gratuitos.",
    "Desenvolva um sistema de inteligência artificial para estudos.",
    "Crie um site de viagens com destinos secretos.",
    "Desenvolva um aplicativo de hábitos saudáveis.",
    "Crie uma plataforma de compartilhamento de livros.",
    "Desenvolva um jogo de investigação criminal.",
    "Crie um sistema de segurança digital.",
    "Desenvolva um aplicativo de gerenciamento de projetos.",
    "Crie uma plataforma para conectar profissionais autônomos.",
    "Desenvolva um simulador de cidade inteligente."
];

let generatedIdeas = JSON.parse(
    localStorage.getItem("nexusIdeas")
) || [];

function updateIdeaCount() {
    document.getElementById("ideaCount").textContent =
        generatedIdeas.length;
}

document.getElementById("generateIdea").addEventListener("click", () => {

    const random = Math.floor(Math.random() * ideas.length);

    const selectedIdea = ideas[random];

    document.getElementById("ideaText").textContent = selectedIdea;

    generatedIdeas.push(selectedIdea);

    localStorage.setItem(
        "nexusIdeas",
        JSON.stringify(generatedIdeas)
    );

    updateIdeaCount();

});

updateIdeaCount();

// =====================================
// SISTEMA DE ANOTAÇÕES
// =====================================

let notes = JSON.parse(
    localStorage.getItem("nexusNotes")
) || [];

const noteForm = document.getElementById("noteForm");
const noteInput = document.getElementById("noteInput");
const notesList = document.getElementById("notesList");

function renderNotes() {

    notesList.innerHTML = "";

    notes.forEach((note, index) => {

        const card = document.createElement("div");
        card.className = "note-card";

        const content = document.createElement("p");
        content.textContent = note;

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "✕ Excluir";

        deleteButton.addEventListener("click", () => {
            deleteNote(index);
        });

        card.appendChild(content);
        card.appendChild(deleteButton);

        notesList.appendChild(card);

    });

    document.getElementById("noteCount").textContent = notes.length;
}

noteForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const value = noteInput.value.trim();

    if (!value) return;

    notes.unshift(value);

    localStorage.setItem(
        "nexusNotes",
        JSON.stringify(notes)
    );

    noteInput.value = "";

    renderNotes();

});

function deleteNote(index) {

    notes.splice(index, 1);

    localStorage.setItem(
        "nexusNotes",
        JSON.stringify(notes)
    );

    renderNotes();
}

renderNotes();

// =====================================
// ASSISTENTE VIRTUAL
// =====================================

const chatForm = document.getElementById("chatForm");
const chatInput = document.getElementById("chatInput");
const chatMessages = document.getElementById("chatMessages");

function addMessage(message, type) {

    const div = document.createElement("div");

    div.className = `message ${type}`;

    div.textContent = message;

    chatMessages.appendChild(div);

    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function getResponse(message) {

    const text = message.toLowerCase();

    if (text.includes("olá") || text.includes("oi") ||
        text.includes("bom dia") || text.includes("boa noite")) {

        return "Olá! É um prazer conversar com você. Como posso ajudar?";
    }

    if (text.includes("hora")) {

        return "Agora são " +
            new Date().toLocaleTimeString("pt-BR") +
            ".";
    }

    if (text.includes("data") || text.includes("dia")) {

        return "Hoje é " +
            new Date().toLocaleDateString("pt-BR") +
            ".";
    }

    if (text.includes("ideia")) {

        const random = ideas[
            Math.floor(Math.random() * ideas.length)
        ];

        return "Aqui está uma ideia para você: " + random;
    }

    if (text.includes("sistema") || text.includes("status")) {

        return "Todos os módulos do NEXUS estão funcionando localmente. Sistema operacional!";
    }

    if (text.includes("javascript")) {

        return "JavaScript permite criar páginas interativas, sistemas, jogos e aplicações completas!";
    }

    if (text.includes("obrigado") || text.includes("obrigada")) {

        return "Por nada! Estou aqui para ajudar sempre que precisar.";
    }

    if (text.includes("quem é você") || text.includes("seu nome")) {

        return "Sou o NEXUS, seu assistente virtual integrado a esta central digital.";
    }

    if (text.includes("ajuda")) {

        return "Você pode perguntar as horas, consultar a data, pedir ideias e verificar o status do sistema.";
    }

    return "Interessante! Ainda estou aprendendo a responder a esse tipo de pergunta. Experimente perguntar sobre horas, data, ideias ou tecnologia.";
}

chatForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const message = chatInput.value.trim();

    if (!message) return;

    addMessage(message, "user");

    chatInput.value = "";

    setTimeout(() => {

        const response = getResponse(message);

        addMessage(response, "bot");

    }, 400);

});

// =====================================
// SUGESTÕES DO ASSISTENTE
// =====================================

document.querySelectorAll(".suggestion").forEach(button => {

    button.addEventListener("click", () => {

        chatInput.value = button.textContent;

        chatForm.requestSubmit();

    });

});

// =====================================
// ANIMAÇÃO DO GRÁFICO
// =====================================

document.querySelectorAll(".bar").forEach(bar => {

    const originalHeight = bar.style.height;

    bar.style.height = "0%";

    setTimeout(() => {
        bar.style.height = originalHeight;
    }, 300);

});

// =====================================
// INICIALIZAÇÃO
// =====================================

console.log("NEXUS inicializado com sucesso!");

console.log("Módulos carregados:");
console.log("- Painel digital");
console.log("- Assistente virtual");
console.log("- Gerador de ideias");
console.log("- Sistema de anotações");
console.log("- Relógio digital");
console.log("- Tema personalizado");
