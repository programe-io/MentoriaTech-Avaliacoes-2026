```javascript
// ==========================================
// FICHA DE ANAMNESE - JAVASCRIPT
// ==========================================

const form = document.getElementById("formAnamnese");

const campos = [
    "nome",
    "nascimento",
    "telefone",
    "email",
    "profissao",
    "estadoCivil",
    "queixa",
    "inicioSintomas",
    "historia",
    "doencas",
    "cirurgias",
    "internacoes",
    "historicoFamiliar",
    "medicamentos",
    "alergias",
    "alimentacao",
    "sono",
    "atividadeFisica",
    "observacoes",
    "conduta",
    "profissional"
];

// ==========================================
// CARREGAR FICHAS
// ==========================================

let fichas = [];

try {
    fichas = JSON.parse(localStorage.getItem("fichasAnamnese")) || [];
} catch (erro) {
    fichas = [];
}

// ==========================================
// SALVAR NO LOCALSTORAGE
// ==========================================

function salvarNoNavegador() {
    localStorage.setItem("fichasAnamnese", JSON.stringify(fichas));
}

// ==========================================
// PEGAR DADOS DO FORMULÁRIO
// ==========================================

function pegarDados() {
    const dados = {};

    campos.forEach(id => {
        const campo = document.getElementById(id);

        if (campo) {
            dados[id] = campo.value.trim();
        }
    });

    return dados;
}

// ==========================================
// SALVAR ANAMNESE
// ==========================================

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const dados = pegarDados();

    if (!dados.nome) {
        alert("Digite o nome do paciente.");
        return;
    }

    const ficha = {
        id: Date.now(),
        dataCadastro: new Date().toLocaleString("pt-BR"),
        ...dados
    };

    fichas.unshift(ficha);

    salvarNoNavegador();

    alert("Anamnese salva com sucesso!");

    form.reset();

    renderizarFichas();
});

// ==========================================
// CRIAR ÁREA DE FICHAS
// ==========================================

const areaFichas = document.createElement("section");

areaFichas.className = "secao";

areaFichas.innerHTML = `
    <h2>📁 Fichas cadastradas</h2>

    <input 
        type="text" 
        id="pesquisaPaciente"
        placeholder="🔎 Pesquisar paciente..."
    >

    <div id="listaFichas"></div>
`;

document.querySelector(".container").appendChild(areaFichas);

const listaFichas = document.getElementById("listaFichas");
const pesquisaPaciente = document.getElementById("pesquisaPaciente");

// ==========================================
// PROTEGER TEXTO HTML
// ==========================================

function escaparHTML(texto) {
    return String(texto || "").replace(/[&<>"']/g, function(caractere) {
        const mapa = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return mapa[caractere];
    });
}

// ==========================================
// EXIBIR FICHAS
// ==========================================

function renderizarFichas() {
    const pesquisa = pesquisaPaciente.value.toLowerCase();

    const resultado = fichas.filter(ficha =>
        (ficha.nome || "").toLowerCase().includes(pesquisa)
    );

    if (resultado.length === 0) {
        listaFichas.innerHTML = `
            <p class="semFichas">
                Nenhuma ficha encontrada.
            </p>
        `;
        return;
    }

    listaFichas.innerHTML = resultado.map(ficha => `
        <div class="fichaCard">

            <div class="fichaInfo">
                <h3>${escaparHTML(ficha.nome)}</h3>

                <p>
                    📅 Cadastro: ${escaparHTML(ficha.dataCadastro)}
                </p>

                <p>
                    📞 ${escaparHTML(ficha.telefone || "Não informado")}
                </p>

                <p>
                    🩺 ${escaparHTML(ficha.queixa || "Sem queixa registrada")}
                </p>
            </div>

            <div class="fichaAcoes">

                <button onclick="visualizarFicha(${ficha.id})">
                    Visualizar
                </button>

                <button onclick="exportarFicha(${ficha.id})">
                    Exportar
                </button>

                <button class="excluir" onclick="excluirFicha(${ficha.id})">
                    Excluir
                </button>

            </div>

        </div>
    `).join("");
}

// ==========================================
// PESQUISAR PACIENTE
// ==========================================

pesquisaPaciente.addEventListener("input", renderizarFichas);

// ==========================================
// VISUALIZAR FICHA
// ==========================================

function visualizarFicha(id) {
    const ficha = fichas.find(f => f.id === id);

    if (!ficha) return;

    let texto = `
=================================
      FICHA DE ANAMNESE
=================================

IDENTIFICAÇÃO

Nome: ${ficha.nome}
Nascimento: ${ficha.nascimento}
Telefone: ${ficha.telefone}
E-mail: ${ficha.email}
Profissão: ${ficha.profissao}
Estado civil: ${ficha.estadoCivil}

QUEIXA PRINCIPAL

${ficha.queixa}

Início dos sintomas:
${ficha.inicioSintomas}

História do problema:
${ficha.historia}

HISTÓRICO DE SAÚDE

Doenças:
${ficha.doencas}

Cirurgias:
${ficha.cirurgias}

Internações:
${ficha.internacoes}

Histórico familiar:
${ficha.historicoFamiliar}

MEDICAMENTOS E ALERGIAS

Medicamentos:
${ficha.medicamentos}

Alergias:
${ficha.alergias}

HÁBITOS

Alimentação:
${ficha.alimentacao}

Sono:
${ficha.sono}

Atividade física:
${ficha.atividadeFisica}

AVALIAÇÃO

Observações:
${ficha.observacoes}

Conduta:
${ficha.conduta}

Profissional:
${ficha.profissional}

Data do cadastro:
${ficha.dataCadastro}

=================================
`;

    alert(texto);
}

// ==========================================
// EXCLUIR FICHA
// ==========================================

function excluirFicha(id) {
    const confirmar = confirm(
        "Deseja realmente excluir esta ficha?"
    );

    if (!confirmar) return;

    fichas = fichas.filter(ficha => ficha.id !== id);

    salvarNoNavegador();

    renderizarFichas();

    alert("Ficha excluída.");
}

// ==========================================
// EXPORTAR FICHA TXT
// ==========================================

function exportarFicha(id) {
    const ficha = fichas.find(f => f.id === id);

    if (!ficha) return;

    let conteudo = "FICHA DE ANAMNESE\n";
    conteudo += "==============================\n\n";

    campos.forEach(campo => {
        const elemento = document.querySelector(
            `label[for="${campo}"]`
        );

        const nomeCampo = elemento
            ? elemento.textContent
            : campo;

        conteudo += `${nomeCampo}\n`;
        conteudo += `${ficha[campo] || "Não informado"}\n\n`;
    });

    conteudo += `Cadastro: ${ficha.dataCadastro}\n`;

    const arquivo = new Blob(
        [conteudo],
        { type: "text/plain;charset=utf-8" }
    );

    const link = document.createElement("a");

    link.href = URL.createObjectURL(arquivo);
    link.download = `Anamnese_${ficha.nome.replace(/\s+/g, "_")}.txt`;

    link.click();

    URL.revokeObjectURL(link.href);
}

// ==========================================
// INICIALIZAR
// ==========================================

renderizarFichas();
```