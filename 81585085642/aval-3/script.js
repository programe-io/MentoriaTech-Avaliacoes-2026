const canvas = document.getElementById("telaJogo");
const ctx = canvas.getContext("2d");
const placarElemento = document.getElementById("placar");

let pontos = 0;
let jogoAtivo = true;

// Configuração do Jogador
const jogador = {
    x: 180,
    y: 440,
    largura: 40,
    altura: 40,
    velocidade: 6,
    cor: "#89b4fa"
};

// Lista de Inimigos (obstáculos)
let inimigos = [];

// Controle do Teclado
const teclas = {
    ArrowLeft: false,
    ArrowRight: false
};

document.addEventListener("keydown", (e) => {
    if (e.key in teclas) teclas[e.key] = true;
});

document.addEventListener("keyup", (e) => {
    if (e.key in teclas) teclas[e.key] = false;
});

// Cria um novo bloco inimigo no topo
function criarInimigo() {
    const largura = 40;
    const xAleatorio = Math.random() * (canvas.width - largura);
    inimigos.push({
        x: xAleatorio,
        y: -40,
        largura: largura,
        altura: 40,
        velocidade: 3 + (pontos * 0.1), // Fica mais rápido com o tempo
        cor: "#f38ba8"
    });
}

// Atualiza posições e verifica colisões
function atualizar() {
    if (!jogoAtivo) return;

    // Movimento do jogador
    if (teclas.ArrowLeft && jogador.x > 0) {
        jogador.x -= jogador.velocidade;
    }
    if (teclas.ArrowRight && jogador.x < canvas.width - jogador.largura) {
        jogador.x += jogador.velocidade;
    }

    // Movimento dos inimigos
    for (let i = 0; i < inimigos.length; i++) {
        let inimigo = inimigos[i];
        inimigo.y += inimigo.velocidade;

        // Verifica colisão (AABB)
        if (
            jogador.x < inimigo.x + inimigo.largura &&
            jogador.x + jogador.largura > inimigo.x &&
            jogador.y < inimigo.y + inimigo.altura &&
            jogador.y + jogador.altura > inimigo.y
        ) {
            jogoAtivo = false;
            alert(`Fim de jogo! Sua pontuação: ${pontos}`);
            document.location.reload(); // Reinicia o jogo
        }

        // Remove inimigos que saíram da tela e soma pontos
        if (inimigo.y > canvas.height) {
            inimigos.splice(i, 1);
            i--;
            pontos++;
            placarElemento.innerText = `Pontos: ${pontos}`;
        }
    }
}

// Desenha tudo na tela
function desenhar() {
    // Limpa a tela a cada frame
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Desenha o jogador
    ctx.fillStyle = jogador.cor;
    ctx.fillRect(jogador.x, jogador.y, jogador.largura, jogador.altura);

    // Desenha os inimigos
    for (let inimigo of inimigos) {
        ctx.fillStyle = inimigo.cor;
        ctx.fillRect(inimigo.x, inimigo.y, inimigo.largura, inimigo.altura);
    }
}

// Loop principal do jogo (60 FPS)
function loopJogo() {
    atualizar();
    desenhar();
    if (jogoAtivo) {
        requestAnimationFrame(loopJogo);
    }
}

// Gera um inimigo a cada 1 segundo e inicia o jogo
setInterval(criarInimigo, 1000);
loopJogo();
