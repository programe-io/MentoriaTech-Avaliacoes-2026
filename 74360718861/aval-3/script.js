
const canvas = document.getElementById("chart");
const ctx = canvas.getContext("2d");

let candles = [];

function generateData() {

    candles = [];

    let price = 95000;

    for (let i = 0; i < 65; i++) {

        let open = price;

        let close = open + (Math.random() - 0.46) * 500;

        let high = Math.max(open, close) + Math.random() * 180;
        let low = Math.min(open, close) - Math.random() * 180;

        candles.push({
            open,
            close,
            high,
            low
        });

        price = close;
    }

    analyzeMarket();
    drawChart();
}

function analyzeMarket() {

    const last = candles[candles.length - 1];
    const previous = candles[candles.length - 2];

    const bullish = last.close > previous.high;
    const bearish = last.close < previous.low;

    const trend =
        candles[64].close > candles[54].close;

    document.getElementById("trend").textContent =
        trend ? "BULLISH" : "BEARISH";

    document.getElementById("trend").style.color =
        trend ? "#00d9a5" : "#ff5364";

    document.getElementById("structure").textContent =
        bullish ? "BOS ↑" :
        bearish ? "BOS ↓" : "RANGE";

    document.getElementById("signal").textContent =
        trend ? "BUY" : "SELL";

    document.getElementById("signal").style.color =
        trend ? "#00d9a5" : "#ff5364";

    document.getElementById("direction").textContent =
        trend ? "Alta" : "Baixa";

    document.getElementById("direction").style.color =
        trend ? "#00d9a5" : "#ff5364";

    document.getElementById("price").textContent =
        last.close.toFixed(2);

    document.getElementById("marketSignal").textContent =
        trend ? "BUY" : "SELL";

    document.getElementById("marketSignal").style.color =
        trend ? "#00d9a5" : "#ff5364";

    document.getElementById("liquidity").textContent =
        bullish || bearish ? "SWEEP" : "NORMAL";
}

function drawChart() {

    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;

    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const width = rect.width;
    const height = rect.height;

    ctx.clearRect(0, 0, width, height);

    const max = Math.max(...candles.map(c => c.high));
    const min = Math.min(...candles.map(c => c.low));

    const padding = 30;

    function getY(price) {
        return padding +
            ((max - price) / (max - min)) *
            (height - padding * 2);
    }

    // Grade do gráfico

    ctx.strokeStyle = "#263449";

    for (let i = 0; i < 6; i++) {

        let y = padding + i * (height - padding * 2) / 5;

        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
    }

    const spacing = width / candles.length;

    // Candles

    candles.forEach((c, i) => {

        const x = i * spacing + spacing / 2;

        const color =
            c.close >= c.open ? "#00d9a5" : "#ff5364";

        ctx.fillStyle = color;
        ctx.strokeStyle = color;

        ctx.beginPath();
        ctx.moveTo(x, getY(c.high));
        ctx.lineTo(x, getY(c.low));
        ctx.stroke();

        const top = getY(Math.max(c.open, c.close));
        const bottom = getY(Math.min(c.open, c.close));

        ctx.fillRect(
            x - spacing * 0.3,
            top,
            spacing * 0.6,
            Math.max(2, bottom - top)
        );
    });

    // Order Block demonstrativo

    const ob = candles[40];

    ctx.fillStyle = "rgba(177,108,255,0.15)";

    ctx.fillRect(
        0,
        getY(ob.high),
        width,
        getY(ob.low) - getY(ob.high)
    );

    ctx.fillStyle = "#b16cff";
    ctx.font = "11px Arial";
    ctx.fillText("ORDER BLOCK", 10, getY(ob.high) - 5);

    // Fair Value Gap

    for (let i = 2; i < candles.length; i++) {

        const first = candles[i - 2];
        const third = candles[i];

        if (third.low > first.high) {

            ctx.fillStyle = "rgba(244,201,93,0.18)";

            ctx.fillRect(
                (i - 2) * spacing,
                getY(third.low),
                spacing * 2,
                getY(first.high) - getY(third.low)
            );
        }
    }

    // Linha do preço atual

    const last = candles[candles.length - 1];

    ctx.strokeStyle = "#00d9a5";
    ctx.setLineDash([5, 5]);

    ctx.beginPath();
    ctx.moveTo(0, getY(last.close));
    ctx.lineTo(width, getY(last.close));
    ctx.stroke();

    ctx.setLineDash([]);

    ctx.fillStyle = "#00d9a5";

    ctx.fillText(
        last.close.toFixed(2),
        width - 75,
        getY(last.close) - 8
    );
}

// Botão atualizar

document.getElementById("refresh")
.addEventListener("click", generateData);

// Alterar timeframe

document.getElementById("timeframe")
.addEventListener("change", generateData);

// Redimensionar gráfico

window.addEventListener("resize", drawChart);

// Inicializar

generateData();
