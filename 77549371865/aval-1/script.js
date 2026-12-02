
// BANCO DE CARTAS DO TAROT
const cartas = [
    {
        nome: "O Louco",
        numero: "0",
        imagem: "🃏",
        significado: "Novos começos, liberdade, espontaneidade e aventuras.",
        amor: "Esteja aberto a novas experiências amorosas.",
        trabalho: "Uma nova oportunidade pode surgir.",
        espiritualidade: "Permita-se descobrir novos caminhos."
    },
    {
        nome: "O Mago",
        numero: "I",
        imagem: "✨",
        significado: "Criatividade, poder pessoal, iniciativa e realização.",
        amor: "Use sua comunicação para fortalecer relações.",
        trabalho: "Você possui habilidades para alcançar seus objetivos.",
        espiritualidade: "Confie no seu potencial de transformação."
    },
    {
        nome: "A Sacerdotisa",
        numero: "II",
        imagem: "🌙",
        significado: "Intuição, mistério, sabedoria e conhecimento interior.",
        amor: "Escute seus sentimentos antes de tomar decisões.",
        trabalho: "Observe mais e aja com sabedoria.",
        espiritualidade: "Conecte-se com sua intuição."
    },
    {
        nome: "A Imperatriz",
        numero: "III",
        imagem: "👑",
        significado: "Abundância, fertilidade, criatividade e prosperidade.",
        amor: "Um momento favorável para carinho e afeto.",
        trabalho: "Criatividade e crescimento estão em destaque.",
        espiritualidade: "Cultive amor e equilíbrio interior."
    },
    {
        nome: "O Imperador",
        numero: "IV",
        imagem: "⚜️",
        significado: "Autoridade, estabilidade, disciplina e liderança.",
        amor: "Busque segurança e equilíbrio nas relações.",
        trabalho: "Organização será importante para o sucesso.",
        espiritualidade: "Desenvolva disciplina e autoconfiança."
    },
    {
        nome: "Os Enamorados",
        numero: "VI",
        imagem: "❤️",
        significado: "Amor, escolhas, união e harmonia.",
        amor: "Uma conexão afetiva merece atenção.",
        trabalho: "Avalie cuidadosamente suas escolhas.",
        espiritualidade: "Procure alinhar suas decisões aos seus valores."
    },
    {
        nome: "A Lua",
        numero: "XVIII",
        imagem: "🌕",
        significado: "Intuição, sonhos, emoções e mistérios.",
        amor: "Procure esclarecer sentimentos e expectativas.",
        trabalho: "Evite decisões precipitadas.",
        espiritualidade: "Observe seus sonhos e emoções."
    },
    {
        nome: "O Sol",
        numero: "XIX",
        imagem: "☀️",
        significado: "Alegria, sucesso, clareza e vitalidade.",
        amor: "Valorize os momentos felizes e a sinceridade.",
        trabalho: "Reconhecimento e conquistas podem estar em destaque.",
        espiritualidade: "Cultive gratidão e positividade."
    },
    {
        nome: "A Estrela",
        numero: "XVII",
        imagem: "⭐",
        significado: "Esperança, inspiração, fé e renovação.",
        amor: "Permita-se viver relações com esperança.",
        trabalho: "Continue acreditando em seus projetos.",
        espiritualidade: "Renove sua conexão consigo mesmo."
    }
];

// SORTEAR CARTA
function sortearCarta() {

    const indice = Math.floor(Math.random() * cartas.length);
    const carta = cartas[indice];

    document.getElementById("nomeCarta").textContent = carta.nome;
    document.getElementById("imagemCarta").textContent = carta.imagem;
    document.getElementById("significadoCarta").textContent = carta.significado;

    document.getElementById("resultado").style.display = "block";
}

// CONSULTAR CARTA
function consultarCarta() {

    const pesquisa = document.getElementById("pesquisa").value
        .trim().toLowerCase();

    const carta = cartas.find(c =>
        c.nome.toLowerCase().includes(pesquisa)
    );

    const resultado = document.getElementById("consultaResultado");

    if (!pesquisa) {
        resultado.innerHTML = "Digite o nome de uma carta.";
        return;
    }

    if (carta) {
        resultado.innerHTML = `
            <h3>${carta.imagem} ${carta.nome}</h3>
            <p><strong>Significado:</strong> ${carta.significado}</p>
            <p><strong>Amor:</strong> ${carta.amor}</p>
            <p><strong>Trabalho:</strong> ${carta.trabalho}</p>
            <p><strong>Espiritualidade:</strong> ${carta.espiritualidade}</p>
        `;
    } else {
        resultado.textContent = "Carta não encontrada. Tente outro nome.";
    }
}

// CONSULTA POR TEMA
function consultarTema(tema) {

    const indice = Math.floor(Math.random() * cartas.length);
    const carta = cartas[indice];

    const resultado = document.getElementById("temaResultado");

    let mensagem = "";

    if (tema === "amor") {
        mensagem = carta.amor;
    } else if (tema === "trabalho") {
        mensagem = carta.trabalho;
    } else {
        mensagem = carta.espiritualidade;
    }

    resultado.innerHTML = `
        <div class="resultado-tema">
            <h3>${carta.imagem} ${carta.nome}</h3>
            <p>${mensagem}</p>
        </div>
    `;
}

// MENU MOBILE
function abrirMenu() {
    document.querySelector("nav").classList.toggle("ativo");
}

// FECHAR MENU AO CLICAR
document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", () => {
        document.querySelector("nav").classList.remove("ativo");
    });
});
