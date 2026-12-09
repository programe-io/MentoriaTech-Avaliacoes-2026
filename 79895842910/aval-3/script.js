
const money = value => {
    return Number(value).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
};

let investments = JSON.parse(
    localStorage.getItem("investments")
) || [];

let history = JSON.parse(
    localStorage.getItem("history")
) || [];

let chart;

function saveData() {
    localStorage.setItem(
        "investments",
        JSON.stringify(investments)
    );

    localStorage.setItem(
        "history",
        JSON.stringify(history)
    );
}

function addHistory(message) {
    history.unshift({
        message,
        date: new Date().toLocaleString("pt-BR")
    });

    saveData();
    renderHistory();
}

function updateDashboard() {
    const total = investments.reduce(
        (sum, item) => sum + item.value,
        0
    );

    document.getElementById("balance").textContent =
        money(total);

    document.getElementById("invested").textContent =
        money(total);

    document.getElementById("profit").textContent =
        money(0);

    updateChart();
}

function addInvestment() {

    const name = document.getElementById(
        "investmentName"
    ).value.trim();

    const type = document.getElementById(
        "investmentType"
    ).value;

    const value = Number(document.getElementById(
        "investmentValue"
    ).value);

    if (!name || !Number.isFinite(value) || value <= 0) {
        alert("Preencha os campos corretamente.");
        return;
    }

    investments.push({
        id: Date.now() + Math.random(),
        name,
        type,
        value
    });

    saveData();

    addHistory(
        `Aplicação simulada: ${name} - ${money(value)}`
    );

    document.getElementById("investmentName").value = "";
    document.getElementById("investmentValue").value = "";

    renderInvestments();
    updateDashboard();
}

function deleteInvestment(id) {

    const item = investments.find(
        investment => investment.id === id
    );

    if (!item) return;

    if (!confirm("Deseja excluir este investimento?")) {
        return;
    }

    investments = investments.filter(
        investment => investment.id !== id
    );

    saveData();

    addHistory(
        `Exclusão de registro: ${item.name} - ${money(item.value)}`
    );

    renderInvestments();
    updateDashboard();
}

function renderInvestments() {

    const list = document.getElementById("investmentList");

    list.innerHTML = "";

    investments.forEach(item => {

        const row = document.createElement("tr");

        const name = document.createElement("td");
        name.textContent = item.name;

        const type = document.createElement("td");
        type.textContent = item.type;

        const value = document.createElement("td");
        value.textContent = money(item.value);

        const action = document.createElement("td");

        const button = document.createElement("button");
        button.textContent = "Excluir";
        button.className = "delete";

        button.addEventListener("click", () => {
            deleteInvestment(item.id);
        });

        action.appendChild(button);

        row.append(name, type, value, action);

        list.appendChild(row);
    });
}

function renderHistory() {

    const container = document.getElementById("history");

    container.innerHTML = "";

    if (history.length === 0) {
        container.textContent =
            "Nenhuma movimentação registrada.";
        return;
    }

    history.slice(0, 20).forEach(item => {

        const div = document.createElement("div");

        div.className = "history-item";

        div.textContent =
            item.date + " — " + item.message;

        container.appendChild(div);
    });
}

function simulate() {

    const initial = Number(
        document.getElementById("initial").value
    );

    const monthly = Number(
        document.getElementById("monthly").value
    );

    const rate = Number(
        document.getElementById("rate").value
    );

    const months = Number(
        document.getElementById("months").value
    );

    if (
        !Number.isFinite(initial) ||
        !Number.isFinite(monthly) ||
        !Number.isFinite(rate) ||
        !Number.isInteger(months) ||
        initial < 0 ||
        monthly < 0 ||
        rate < 0 ||
        months < 1 ||
        months > 1200 ||
        initial + monthly <= 0
    ) {
        alert("Informe valores válidos para a simulação.");
        return;
    }

    const monthlyRate = rate / 100;

    let balance = initial;

    const labels = ["Início"];
    const values = [initial];

    for (let i = 1; i <= months; i++) {

        balance =
            balance * (1 + monthlyRate) + monthly;

        labels.push("Mês " + i);
        values.push(Number(balance.toFixed(2)));
    }

    const invested = initial + monthly * months;

    const profit = balance - invested;

    document.getElementById("result").textContent =
        money(balance);

    document.getElementById("details").textContent =
        "Total aplicado: " + money(invested) +
        " | Rendimento estimado: " + money(profit);

    updateChart(labels, values);
}

function updateChart(
    labels = null,
    values = null
) {

    const canvas = document.getElementById(
        "investmentChart"
    );

    const total = investments.reduce(
        (sum, item) => sum + item.value,
        0
    );

    const chartLabels = labels || [
        "Início",
        "Atual"
    ];

    const chartValues = values || [
        0,
        total
    ];

    if (chart) {
        chart.destroy();
    }

    chart = new Chart(canvas, {

        type: "line",

        data: {
            labels: chartLabels,

            datasets: [{
                label: "Patrimônio (R$)",

                data: chartValues,

                borderColor: "#00d4aa",

                backgroundColor: "rgba(0, 212, 170, 0.12)",

                fill: true,

                tension: 0.4,

                pointRadius: 2
            }]
        },

        options: {
            responsive: true,

            maintainAspectRatio: true,

            plugins: {
                legend: {
                    labels: {
                        color: "#ffffff"
                    }
                }
            },

            scales: {
                x: {
                    ticks: {
                        color: "#9caec5",
                        maxTicksLimit: 8
                    },

                    grid: {
                        color: "#25334a"
                    }
                },

                y: {
                    beginAtZero: true,

                    ticks: {
                        color: "#9caec5",

                        callback: value =>
                            "R$ " + value.toLocaleString("pt-BR")
                    },

                    grid: {
                        color: "#25334a"
                    }
                }
            }
        }
    });
}

// Inicialização
renderInvestments();
renderHistory();
updateDashboard();
