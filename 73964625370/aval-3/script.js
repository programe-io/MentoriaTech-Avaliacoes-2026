const CHAVE = "clinica-imc:v2";
const CHAVE_TEMA = "clinica-imc:tema";
const FAIXAS = [
    { id: "abaixo", nome: "Abaixo do peso", max: 18.5, cor: "var(--c-abaixo)" },
    { id: "normal", nome: "Peso adequado", max: 25, cor: "var(--c-normal)" },
    { id: "sobrepeso", nome: "Sobrepeso", max: 30, cor: "var(--c-sobrepeso)" },
    { id: "ob1", nome: "Obesidade grau I", max: 35, cor: "var(--c-ob1)" },
    { id: "ob2", nome: "Obesidade grau II", max: 40, cor: "var(--c-ob2)" },
    { id: "ob3", nome: "Obesidade grau III", max: Infinity, cor: "var(--c-ob3)" }
];

const el = (id) => document.getElementById(id);
let fichas = [];
let editando = null;
let historicoId = null;
let ordem = { k: "nome", d: 1 };
let ultimoCalculo = null;

const imcDe = (peso, altura) => peso / (altura * altura);
const faixaDe = (imc) => FAIXAS.find((f) => imc < f.max);
const fmt = (n, c = 1) => n.toFixed(c).replace(".", ",");
const atual = (f) => f.medicoes[f.medicoes.length - 1];
const hoje = () => new Date().toISOString().slice(0, 10);
const dataBR = (iso) => iso.split("-").reverse().join("/");

// ---------- armazenamento ----------
function carregar() {
    try { fichas = JSON.parse(localStorage.getItem(CHAVE)) || []; } catch { fichas = []; }
}
function persistir() {
    try { localStorage.setItem(CHAVE, JSON.stringify(fichas)); } catch {}
}

// ---------- abas ----------
function irPara(nome) {
    document.querySelectorAll(".vista").forEach((v) => v.classList.toggle("escondido", v.id !== "aba-" + nome));
    document.querySelectorAll(".aba").forEach((b) => b.classList.toggle("ativa", b.dataset.aba === nome));
}

// ---------- formulário de cadastro ----------
function lerForm() {
    return {
        nome: el("fNome").value.trim(),
        idade: parseInt(el("fIdade").value, 10),
        sexo: el("fSexo").value,
        peso: parseFloat(el("fPeso").value),
        altura: parseFloat(el("fAltura").value)
    };
}
function erroMedida(peso, altura) {
    if (!(peso > 0 && peso <= 500)) return "Informe um peso válido, em quilos.";
    if (!(altura >= 0.5 && altura <= 2.7)) return "Informe a altura em metros, entre 0,50 e 2,70. Ex.: 1.75";
    return "";
}
function erroFicha(d) {
    if (d.nome.length < 3) return "Informe o nome completo, com pelo menos 3 letras.";
    if (!(d.idade >= 2 && d.idade <= 120)) return "A idade deve estar entre 2 e 120 anos.";
    if (!d.sexo) return "Selecione o sexo.";
    return erroMedida(d.peso, d.altura);
}
function mostrarErro(msg) {
    el("msgErro").textContent = msg;
    el("msgErro").classList.toggle("escondido", !msg);
}

function exibirResultado(peso, altura, idade) {
    const imc = imcDe(peso, altura);
    const f = faixaDe(imc);
    el("rValor").textContent = fmt(imc);
    el("rClasse").textContent = f.nome;
    el("rFaixa").style.background = f.cor;
    el("rAviso").textContent = idade && idade < 20
        ? "Para menores de 20 anos, o correto é avaliar o IMC por idade e sexo. Esta faixa é só uma referência."
        : "Faixas de adultos segundo a OMS.";
    el("resultadoVazio").classList.add("escondido");
    el("resultadoCheio").classList.remove("escondido");
    ultimoCalculo = imc;
    renderPainel();
    return imc;
}

function calcular() {
    const d = lerForm();
    const erro = erroMedida(d.peso, d.altura);
    if (erro) { mostrarErro(erro); return; }
    mostrarErro("");
    exibirResultado(d.peso, d.altura, d.idade);
}

function gravar(e) {
    e.preventDefault();
    const d = lerForm();
    const erro = erroFicha(d);
    if (erro) { mostrarErro(erro); return; }
    mostrarErro("");
    const imc = exibirResultado(d.peso, d.altura, d.idade);
    if (editando) {
        const f = fichas.find((x) => x.id === editando);
        Object.assign(f, { nome: d.nome, idade: d.idade, sexo: d.sexo });
        Object.assign(atual(f), { peso: d.peso, altura: d.altura, imc });
    } else {
        fichas.push({ id: Date.now(), nome: d.nome, idade: d.idade, sexo: d.sexo,
            medicoes: [{ data: hoje(), peso: d.peso, altura: d.altura, imc }] });
    }
    persistir();
    encerrarEdicao();
    renderTudo();
    irPara("fichas");
}

function editar(id) {
    const f = fichas.find((x) => x.id === id);
    if (!f) return;
    editando = id;
    const m = atual(f);
    el("fNome").value = f.nome; el("fIdade").value = f.idade; el("fSexo").value = f.sexo;
    el("fPeso").value = m.peso; el("fAltura").value = m.altura;
    el("tituloCadastro").textContent = "Editando paciente";
    el("btnGravar").textContent = "Salvar alterações";
    el("btnDesistir").classList.remove("escondido");
    irPara("cadastro");
    el("fNome").focus();
}
function encerrarEdicao() {
    editando = null;
    el("formFicha").reset();
    el("tituloCadastro").textContent = "Novo paciente";
    el("btnGravar").textContent = "Salvar paciente";
    el("btnDesistir").classList.add("escondido");
    el("resultadoCheio").classList.add("escondido");
    el("resultadoVazio").classList.remove("escondido");
    mostrarErro("");
}
function remover(id) {
    const f = fichas.find((x) => x.id === id);
    if (!f || !confirm(`Excluir o paciente ${f.nome}? Essa ação não pode ser desfeita.`)) return;
    fichas = fichas.filter((x) => x.id !== id);
    if (editando === id) encerrarEdicao();
    persistir();
    renderTudo();
}

// ---------- histórico de medições ----------
function abrirHistorico(id) {
    historicoId = id;
    const f = fichas.find((x) => x.id === id);
    el("histNome").textContent = "Histórico de " + f.nome;
    el("mPeso").value = "";
    el("mAltura").value = atual(f).altura;
    el("msgMedicao").classList.add("escondido");
    renderHistorico();
    el("dlgHist").showModal();
}
function renderHistorico() {
    const f = fichas.find((x) => x.id === historicoId);
    if (!f) return;
    const ms = f.medicoes;
    // gráfico de linha simples em SVG
    const W = 300, H = 90, P = 12;
    const vals = ms.map((m) => m.imc);
    const min = Math.min(...vals) - 1, max = Math.max(...vals) + 1;
    const pts = ms.map((m, i) => {
        const x = ms.length === 1 ? W / 2 : P + (i * (W - 2 * P)) / (ms.length - 1);
        const y = H - P - ((m.imc - min) / (max - min)) * (H - 2 * P);
        return [x, y];
    });
    const linha = pts.map((p) => p.join(",")).join(" ");
    el("histGrafico").innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Evolução do IMC">
        <polyline points="${linha}" fill="none" stroke="var(--marca)" stroke-width="2"/>
        ${pts.map((p, i) => `<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="${faixaDe(ms[i].imc).cor}"/>`).join("")}</svg>`;

    el("histLista").innerHTML = "";
    [...ms].reverse().forEach((m, idxRev) => {
        const i = ms.length - 1 - idxRev;
        const li = document.createElement("li");
        const fx = faixaDe(m.imc);
        const txt = document.createElement("span");
        txt.innerHTML = `<span class="ponto"><i style="background:${fx.cor}"></i>IMC ${fmt(m.imc)}</span> - ${fmt(m.peso)} kg, ${fmt(m.altura, 2)} m (${dataBR(m.data)})`;
        li.appendChild(txt);
        if (ms.length > 1) {
            const b = document.createElement("button");
            b.className = "botao mini perigo"; b.textContent = "Remover";
            b.onclick = () => { f.medicoes.splice(i, 1); persistir(); renderHistorico(); renderTudo(); };
            li.appendChild(b);
        }
        el("histLista").appendChild(li);
    });
}
function novaMedicao(e) {
    e.preventDefault();
    const peso = parseFloat(el("mPeso").value), altura = parseFloat(el("mAltura").value);
    const erro = erroMedida(peso, altura);
    el("msgMedicao").textContent = erro;
    el("msgMedicao").classList.toggle("escondido", !erro);
    if (erro) return;
    const f = fichas.find((x) => x.id === historicoId);
    const imc = imcDe(peso, altura);
    f.medicoes.push({ data: hoje(), peso, altura, imc });
    ultimoCalculo = imc;
    persistir();
    el("mPeso").value = "";
    renderHistorico();
    renderTudo();
}

// ---------- renderização ----------
function renderPainel() {
    el("statTotal").textContent = fichas.length;
    el("statUltimo").textContent = ultimoCalculo ? fmt(ultimoCalculo) : "--";
    el("statMedia").textContent = fichas.length
        ? fmt(fichas.reduce((s, f) => s + atual(f).imc, 0) / fichas.length) : "--";

    const cont = Object.fromEntries(FAIXAS.map((f) => [f.id, 0]));
    fichas.forEach((f) => cont[faixaDe(atual(f).imc).id]++);
    const maior = Math.max(1, ...Object.values(cont));
    el("distribuicao").innerHTML = "";
    FAIXAS.forEach((fx) => {
        const b = document.createElement("button");
        b.type = "button"; b.className = "linha-faixa";
        b.innerHTML = `<span>${fx.nome}</span><span class="trilho"><i style="width:${(cont[fx.id] / maior) * 100}%;background:${fx.cor}"></i></span><b>${cont[fx.id]}</b>`;
        b.onclick = () => { el("filtroFaixa").value = fx.id; renderTabela(); irPara("fichas"); };
        el("distribuicao").appendChild(b);
    });
}

function valorOrdem(f, k) {
    if (k === "nome" || k === "idade") return f[k];
    return atual(f)[k];
}
function renderTabela() {
    const termo = el("busca").value.trim().toLowerCase();
    const faixa = el("filtroFaixa").value;
    const lista = fichas
        .filter((f) => f.nome.toLowerCase().includes(termo) && (!faixa || faixaDe(atual(f).imc).id === faixa))
        .sort((a, b) => {
            const x = valorOrdem(a, ordem.k), y = valorOrdem(b, ordem.k);
            return (typeof x === "string" ? x.localeCompare(y, "pt-BR") : x - y) * ordem.d;
        });
    document.querySelectorAll(".ordenar").forEach((b) => {
        if (b.dataset.ordem === ordem.k) b.dataset.dir = ordem.d; else delete b.dataset.dir;
    });
    const tb = el("corpoTabela");
    tb.innerHTML = "";
    if (!lista.length) {
        const tr = document.createElement("tr"), td = document.createElement("td");
        td.colSpan = 6; td.className = "vazio";
        td.textContent = fichas.length ? "Nenhum paciente com esses filtros." : "Nenhum paciente ainda. Use a aba Cadastro para adicionar o primeiro.";
        tr.appendChild(td); tb.appendChild(tr);
        return;
    }
    lista.forEach((f) => {
        const m = atual(f), fx = faixaDe(m.imc);
        const tr = document.createElement("tr");
        [f.nome, `${f.idade} anos`, `${fmt(m.peso)} kg`, `${fmt(m.altura, 2)} m`].forEach((t) => {
            const td = document.createElement("td"); td.textContent = t; tr.appendChild(td);
        });
        const tdI = document.createElement("td");
        tdI.innerHTML = `<span class="ponto"><i style="background:${fx.cor}"></i>${fmt(m.imc)}</span>`;
        tdI.title = fx.nome; tr.appendChild(tdI);

        const tdA = document.createElement("td");
        [["Histórico", "", () => abrirHistorico(f.id)], ["Editar", "", () => editar(f.id)], ["Excluir", " perigo", () => remover(f.id)]]
            .forEach(([t, cls, fn]) => {
                const b = document.createElement("button");
                b.className = "botao mini" + cls; b.textContent = t; b.onclick = fn;
                tdA.appendChild(b);
            });
        tr.appendChild(tdA); tb.appendChild(tr);
    });
}
function renderTudo() { renderPainel(); renderTabela(); }

// ---------- CSV e tema ----------
function exportarCsv() {
    if (!fichas.length) { alert("Não há pacientes para exportar."); return; }
    const q = (v) => `"${String(v).replace(/"/g, '""')}"`;
    const linhas = [["Nome", "Idade", "Sexo", "Peso (kg)", "Altura (m)", "IMC", "Faixa", "Medições"]];
    fichas.forEach((f) => { const m = atual(f);
        linhas.push([f.nome, f.idade, f.sexo, m.peso, m.altura, m.imc.toFixed(1), faixaDe(m.imc).nome, f.medicoes.length]); });
    const csv = "\uFEFF" + linhas.map((l) => l.map(q).join(";")).join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url; a.download = "pacientes-imc.csv"; a.click();
    URL.revokeObjectURL(url);
}
function aplicarTema(t) {
    document.documentElement.dataset.tema = t;
    el("alternarTema").textContent = t === "escuro" ? "Modo claro" : "Modo escuro";
    try { localStorage.setItem(CHAVE_TEMA, t); } catch {}
}

// ---------- início ----------
FAIXAS.forEach((f) => {
    const o = document.createElement("option"); o.value = f.id; o.textContent = f.nome;
    el("filtroFaixa").appendChild(o);
});
let tema = "claro";
try { tema = localStorage.getItem(CHAVE_TEMA) || (matchMedia("(prefers-color-scheme: dark)").matches ? "escuro" : "claro"); } catch {}
aplicarTema(tema);

document.querySelectorAll(".aba").forEach((b) => (b.onclick = () => irPara(b.dataset.aba)));
document.querySelectorAll(".ordenar").forEach((b) => (b.onclick = () => {
    const k = b.dataset.ordem;
    ordem = { k, d: ordem.k === k ? -ordem.d : 1 };
    renderTabela();
}));
el("alternarTema").onclick = () => aplicarTema(document.documentElement.dataset.tema === "escuro" ? "claro" : "escuro");
el("formFicha").addEventListener("submit", gravar);
el("btnCalc").onclick = calcular;
el("btnDesistir").onclick = encerrarEdicao;
el("btnCsv").onclick = exportarCsv;
el("busca").addEventListener("input", renderTabela);
el("filtroFaixa").addEventListener("change", renderTabela);
el("formMedicao").addEventListener("submit", novaMedicao);
el("histFechar").onclick = () => el("dlgHist").close();

carregar();
renderTudo();