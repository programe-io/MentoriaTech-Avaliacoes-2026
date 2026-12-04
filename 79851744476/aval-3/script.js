
const canvas = document.getElementById("waves");
const ctx = canvas.getContext("2d");

let animation = 0;

function ajustarCanvas() {
    const rect = canvas.getBoundingClientRect();

    canvas.width = rect.width * window.devicePixelRatio;
    canvas.height = rect.height * window.devicePixelRatio;

    ctx.scale(
        window.devicePixelRatio,
        window.devicePixelRatio
    );
}

function desenharOndas() {
    const largura = canvas.clientWidth;
    const altura = canvas.clientHeight;

    ctx.clearRect(0, 0, largura, altura);

    // Ondas do lado direito
    for (let i = 0; i < 45; i++) {
        ctx.beginPath();

        for (let x = 0; x <= largura; x += 3) {
            let y =
                270 +
                Math.sin(x * 0.012 + i * 0.09 + animation) * 45 +
                Math.sin(x * 0.006 + animation) * 35 +
                i * 3.5;

            if (x < largura * 0.58) {
                y += (largura * 0.58 - x) * 0.5;
            }

            if (x === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
        }

        ctx.strokeStyle = `rgba(0, 220, 170, ${0.25 + i * 0.009})`;
        ctx.lineWidth = 0.8;
        ctx.stroke();
    }

    // Ondas decorativas superiores
    for (let i = 0; i < 25; i++) {
        ctx.beginPath();

        for (let x = -40; x < 100; x += 2) {
            const y =
                35 +
                Math.sin(x * 0.06 + i * 0.12) * 30 +
                i * 2;

            if (x === -40) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
        }

        ctx.strokeStyle = "rgba(0, 220, 170, 0.5)";
        ctx.lineWidth = 0.7;
        ctx.stroke();
    }

    animation += 0.008;

    requestAnimationFrame(desenharOndas);
}

window.addEventListener("resize", ajustarCanvas);

ajustarCanvas();
desenharOndas();
