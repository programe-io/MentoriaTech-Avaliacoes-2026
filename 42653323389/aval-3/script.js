
// NAVEGAÇÃO ENTRE AS PÁGINAS

function abrirPagina(pagina) {

    const paginas = document.querySelectorAll(".page");
    const menus = document.querySelectorAll(".menu-item");

    paginas.forEach(item => {
        item.classList.remove("active-page");
    });

    menus.forEach(item => {
        item.classList.remove("active");
    });

    document.getElementById(pagina).classList.add("active-page");

    const menuAtivo = document.querySelector(
        `.menu-item[data-page="${pagina}"]`
    );

    if (menuAtivo) {
        menuAtivo.classList.add("active");
    }

    const titulos = {
        inicio: "Painel Inicial",
        anamnese: "Nova Anamnese",
        pacientes: "Pacientes"
    };

    document.getElementById("page-title").textContent =
        titulos[pagina] || "NutriCare";

    if (pagina === "pacientes") {
        listarPacientes();
    }

    if (pagina === "inicio") {
        atualizarDashboard();
    }
}

// EVENTOS DO MENU

document.querySelectorAll(".menu-item").forEach(item => {

    item.addEventListener("click", function(event) {

        event.preventDefault();

        abrirPagina(this.dataset.page);

    });

});

// CÁLCULO AUTOMÁTICO DO IMC

const campoPeso = document.getElementById("peso");
const campoAltura = document.getElementById("altura");
const campoIMC = document.getElementById("imc");

function calcularIMC() {

    const peso = parseFloat(campoPeso.value);
    const altura = parseFloat(campoAltura.value);

    if (
        !Number.isFinite(peso) ||
        !Number.isFinite(altura) ||
        peso <= 0 ||
        altura <= 0
    ) {
        campoIMC.value = "";
        return;
    }

    const imc = peso / (altura * altura);

    campoIMC.value = imc.toFixed(2);
}

campoPeso.addEventListener("input", calcularIMC);
campoAltura.addEventListener("input", calcularIMC);

// ATUALIZAR PAINEL

function atualizarDashboard() {

    const pacientes = JSON.parse(
        localStorage.getItem("pacientes")
    ) || [];

    document.getElementById("total-pacientes").textContent =
        pacientes.length;

    document.getElementById("total-anamneses").textContent =
        pacientes.length;
}

// INICIALIZAÇÃO

document.addEventListener("DOMContentLoaded", () => {

    atualizarDashboard();

});
