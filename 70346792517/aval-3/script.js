
// Configuração geral da página
document.body.style.margin = "0";
document.body.style.padding = "0";
document.body.style.boxSizing = "border-box";
document.body.style.fontFamily = "Arial, sans-serif";
document.body.style.background = "#f1f5f9";
document.body.style.color = "#333";

// Cabeçalho
const header = document.querySelector("header");

if (header) {
    header.style.background = "#075985";
    header.style.color = "white";
    header.style.textAlign = "center";
    header.style.padding = "30px 15px";
}

// Container
document.querySelectorAll(".container").forEach(element => {
    element.style.width = "90%";
    element.style.maxWidth = "1200px";
    element.style.margin = "30px auto";
});

// Resumo
document.querySelectorAll(".resumo").forEach(element => {
    element.style.display = "grid";
    element.style.gridTemplateColumns = "repeat(3, 1fr)";
    element.style.gap = "20px";
    element.style.marginBottom = "30px";
});

// Cards
document.querySelectorAll(".card").forEach(element => {
    element.style.background = "white";
    element.style.padding = "25px";
    element.style.borderRadius = "10px";
    element.style.textAlign = "center";
    element.style.boxShadow = "0 3px 10px #0001";
});

// Formulários e tabelas
document.querySelectorAll(".formulario, .tabela-section").forEach(element => {
    element.style.background = "white";
    element.style.padding = "25px";
    element.style.borderRadius = "10px";
    element.style.marginBottom = "25px";
    element.style.boxShadow = "0 3px 10px #0001";
});

// Títulos
document.querySelectorAll("h2").forEach(element => {
    element.style.color = "#075985";
    element.style.marginBottom = "20px";
});

// Formulários
document.querySelectorAll("form").forEach(element => {
    element.style.display = "flex";
    element.style.flexDirection = "column";
    element.style.gap = "10px";
});

// Labels
document.querySelectorAll("label").forEach(element => {
    element.style.fontWeight = "bold";
});

// Inputs
document.querySelectorAll("input").forEach(element => {
    element.style.width = "100%";
    element.style.padding = "12px";
    element.style.border = "1px solid #ccc";
    element.style.borderRadius = "6px";
    element.style.fontSize = "15px";
});

// Botões
document.querySelectorAll("button").forEach(element => {
    element.style.padding = "12px 18px";
    element.style.border = "none";
    element.style.borderRadius = "6px";
    element.style.background = "#0284c7";
    element.style.color = "white";
    element.style.fontWeight = "bold";
    element.style.cursor = "pointer";
    element.style.marginTop = "10px";
});

// Botões de excluir
document.querySelectorAll(".btn-excluir").forEach(element => {
    element.style.background = "#dc2626";
});

// Mensagens de erro
document.querySelectorAll(".erro").forEach(element => {
    element.style.color = "#dc2626";
    element.style.background = "#fee2e2";
    element.style.padding = "12px";
    element.style.borderRadius = "6px";
});

// Tabelas
document.querySelectorAll(".tabela-container").forEach(element => {
    element.style.overflowX = "auto";
});

document.querySelectorAll("table").forEach(element => {
    element.style.width = "100%";
    element.style.minWidth = "900px";
    element.style.borderCollapse = "collapse";
});

document.querySelectorAll("th").forEach(element => {
    element.style.background = "#075985";
    element.style.color = "white";
});

document.querySelectorAll("th, td").forEach(element => {
    element.style.padding = "13px";
    element.style.borderBottom = "1px solid #ddd";
    element.style.textAlign = "center";
});

// Selos
const cores = {
    "baixo-peso": ["#dbeafe", "#1d4ed8"],
    "normal": ["#dcfce7", "#166534"],
    "sobrepeso": ["#fef3c7", "#92400e"],
    "obesidade": ["#fee2e2", "#b91c1c"],
    "especial": ["#e0e7ff", "#3730a0"]
};

Object.keys(cores).forEach(classe => {
    document.querySelectorAll("." + classe).forEach(element => {
        element.style.background = cores[classe][0];
        element.style.color = cores[classe][1];
        element.style.display = "inline-block";
        element.style.padding = "6px 10px";
        element.style.borderRadius = "5px";
        element.style.fontSize = "12px";
        element.style.fontWeight = "bold";
    });
});

// Mensagem vazia
document.querySelectorAll(".mensagem-vazia").forEach(element => {
    element.style.textAlign = "center";
    element.style.color = "#777";
    element.style.padding = "20px";
});

// Avisos
document.querySelectorAll(".aviso").forEach(element => {
    element.style.background = "#e0f2fe";
    element.style.color = "#075985";
    element.style.borderLeft = "5px solid #0284c7";
    element.style.padding = "18px";
    element.style.borderRadius = "6px";
    element.style.marginBottom = "25px";
});

// Rodapé
document.querySelectorAll("footer").forEach(element => {
    element.style.background = "#075985";
    element.style.color = "white";
    element.style.textAlign = "center";
    element.style.padding = "20px";
});

// Responsividade
function ajustarTela() {
    const resumo = document.querySelector(".resumo");
    const container = document.querySelector(".container");

    if (window.innerWidth <= 700) {
        if (resumo) {
            resumo.style.gridTemplateColumns = "1fr";
        }

        if (container) {
            container.style.width = "95%";
        }
    } else {
        if (resumo) {
            resumo.style.gridTemplateColumns = "repeat(3, 1fr)";
        }

        if (container) {
            container.style.width = "90%";
        }
    }
}

window.addEventListener("resize", ajustarTela);
ajustarTela();
