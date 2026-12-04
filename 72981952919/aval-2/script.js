
const jardim = document.getElementById("jardim");

let energia = 150;
let vidas = 3;
let selecionada = null;
let plantas = [];
let zumbis = [];
let jogoAtivo = false;
let intervaloZumbis;
let intervaloJogo;
let intervaloEnergia;

const linhas = 5;
const colunas = 8;

function criarJardim() {
    jardim.innerHTML = "";

    for (let linha = 0; linha < linhas; linha++) {
        for (let coluna = 0; coluna < colunas; coluna++) {

            const celula = document.createElement("div");
            celula.className = "celula";
            celula.dataset.linha = linha;
            celula.dataset.coluna = coluna;

            celula.onclick = () => colocarPlanta(linha, coluna);

            jardim.appendChild(celula);
        }
    }
}

function selecionar(tipo) {
    if (!jogoAtivo) return;

    selecionada = tipo;

    document.getElementById("mensagem").innerText =
        "Planta selecionada! Escolha um espaço no jardim.";
}

function colocarPlanta(linha, coluna) {
    if (!jogoAtivo || !selecionada) return;

    const existente = plantas.some(
        p => p.linha === linha && p.coluna === coluna
    );

    if (existente) {
        mensagem("Esse espaço já possui uma planta!");
        return;
    }

    const custo = selecionada === "girassol" ? 50 : 100;

    if (energia < custo) {
        mensagem("Energia insuficiente!");
        return;
    }

    energia -= custo;

    plantas.push({
        linha,
        coluna,
        tipo: selecionada,
        recarga: 0
    });

    selecionada = null;
    atualizar();
    desenhar();
}

function criarZumbi() {
    if (!jogoAtivo) return;

    const linha = Math.floor(Math.random() * linhas);

    zumbis.push({
        linha,
        coluna: colunas - 1,
        vida: 3
    });

    atualizar();
}

function atualizar() {
    document.getElementById("energia").innerText = energia;
    document.getElementById("zumbis").innerText = zumbis.length;
    document.getElementById("vidas").innerText = vidas;
}

function mensagem(texto) {
    document.getElementById("mensagem").innerText = texto;
}

function desenhar() {
    const celulas = document.querySelectorAll(".celula");

    celulas.forEach(c => c.innerHTML = "");

    plantas.forEach(p => {
        const indice = p.linha * colunas + p.coluna;
        const elemento = document.createElement("span");

        elemento.className = "planta";
        elemento.innerText =
            p.tipo === "girassol" ? "🌻" : "🌱";

        celulas[indice].appendChild(elemento);
    });

    zumbis.forEach(z => {
        const indice = z.linha * colunas + z.coluna;
        const elemento = document.createElement("span");

        elemento.className = "zumbi";
        elemento.innerText = "🧟";

        celulas[indice].appendChild(elemento);
    });
}

function movimentarZumbis() {
    if (!jogoAtivo) return;

    zumbis.forEach(z => {
        const planta = plantas.find(
            p => p.linha === z.linha &&
                 p.coluna === z.coluna - 1
        );

        if (planta) {
            planta.vida = (planta.vida || 1) - 1;

            if (planta.vida <= 0) {
                plantas = plantas.filter(p => p !== planta);
            }
        } else {
            z.coluna--;
        }
    });

    const chegou = zumbis.filter(z => z.coluna < 0).length;

    vidas -= chegou;

    zumbis = zumbis.filter(z => z.coluna >= 0);

    if (vidas <= 0) {
        finalizar(false);
        return;
    }

    desenhar();
    atualizar();
}

function atacar() {
    if (!jogoAtivo) return;

    plantas.forEach(p => {
        if (p.tipo !== "atiradora") return;

        const alvo = zumbis.find(
            z => z.linha === p.linha &&
                 z.coluna > p.coluna
        );

        if (alvo) {
            alvo.vida--;

            if (alvo.vida <= 0) {
                zumbis = zumbis.filter(z => z !== alvo);
                energia += 25;
            }
        }
    });

    zumbis = zumbis.filter(z => z.vida > 0);

    atualizar();
}

function produzirEnergia() {
    if (!jogoAtivo) return;

    const girassois = plantas.filter(
        p => p.tipo === "girassol"
    ).length;

    energia += girassois * 10;

    atualizar();
}

function finalizar(vitoria) {
    jogoAtivo = false;

    clearInterval(intervaloZumbis);
    clearInterval(intervaloJogo);
    clearInterval(intervaloEnergia);

    mensagem(
        vitoria
        ? "🏆 VOCÊ VENCEU! Jardim protegido!"
        : "💀 GAME OVER! Os zumbis invadiram o jardim!"
    );

    if (vitoria) {
        alert("PARABÉNS! VOCÊ VENCEU!");
    } else {
        alert("GAME OVER! Tente novamente!");
    }
}

function iniciarJogo() {
    clearInterval(intervaloZumbis);
    clearInterval(intervaloJogo);
    clearInterval(intervaloEnergia);

    energia = 150;
    vidas = 3;
    selecionada = null;
    plantas = [];
    zumbis = [];
    jogoAtivo = true;

    criarJardim();
    atualizar();
    mensagem("Escolha suas plantas e defenda o jardim!");

    intervaloZumbis = setInterval(criarZumbi, 3500);
    intervaloJogo = setInterval(() => {
        movimentarZumbis();
        atacar();
    }, 1000);

    intervaloEnergia = setInterval(produzirEnergia, 5000);
}

iniciarJogo();
