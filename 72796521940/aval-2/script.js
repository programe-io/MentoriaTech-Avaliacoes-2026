const sales = document.getElementById("salesChart");

new Chart(sales, {
    type: "line",

    data: {
        labels: [
            "Jan", "Fev", "Mar",
            "Abr", "Mai", "Jun"
        ],

        datasets: [{
            label: "Vendas",
            data: [120, 190, 150, 250, 220, 350],
            borderColor: "#2563eb",
            backgroundColor: "rgba(37,99,235,0.15)",
            fill: true,
            tension: 0.4
        \}]
    \},

    options: {
        responsive: true,
        maintainAspectRatio: true
    \}
\});


/* GRÁFICO DE DISTRIBUIÇÃO */

const pie = document.getElementById("pieChart");

new Chart(pie, {
    type: "doughnut",

    data: {
        labels: ["Produtos", "Serviços", "Outros"],

        datasets: [{
            data: [55, 30, 15],
            backgroundColor: [
                "#2563eb",
                "#38bdf8",
                "#f59e0b"
            ]
        \}]
    \},

    options: {
        responsive: true,
        maintainAspectRatio: true
    \}
\});


/* ADICIONAR USUÁRIO */

function addUser() {

    const name = prompt("Digite o nome do usuário:");

    if (!name || !name.trim()) {
        alert("Nome inválido!");
        return;
    \}

    const email = prompt("Digite o email do usuário:");

    if (!email || !email.trim()) {
        alert("Email inválido!");
        return;
    \}

    const table = document.getElementById("userTable");

    const row = document.createElement("tr");

    const nameCell = document.createElement("td");
    nameCell.textContent = name.trim();

    const emailCell = document.createElement("td");
    emailCell.textContent = email.trim();

    const statusCell = document.createElement("td");
    const status = document.createElement("span");
    status.className = "status";
    status.textContent = "Ativo";
    statusCell.appendChild(status);

    const actionCell = document.createElement("td");
    const button = document.createElement("button");

    button.className = "delete";
    button.textContent = "Excluir";
    button.onclick = function() {
        deleteUser(button);
    \};

    actionCell.appendChild(button);

    row.append(
        nameCell,
        emailCell,
        statusCell,
        actionCell
    );

    table.appendChild(row);

    alert("Usuário cadastrado com sucesso!");

\}


/* EXCLUIR USUÁRIO */

function deleteUser(button) {

    const confirmation = confirm(
        "Deseja realmente excluir este usuário?"
    );

    if (confirmation) {
        button.closest("tr").remove();
    \}

\}


/* PESQUISAR USUÁRIO */

document.getElementById("search")
.addEventListener("input", function() {

    const search = this.value.toLowerCase();

    const rows = document.querySelectorAll(
        "#userTable tr"
    );

    rows.forEach(row => {

        const text = row.textContent.toLowerCase();

        row.style.display = text.includes(search)
            ? ""
            : "none";

    \});

\});$0