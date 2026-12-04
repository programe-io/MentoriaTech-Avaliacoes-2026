/* Calculadora de IMC  */
const $ = (id) => document.getElementById(id);
const form = $("form-pessoa"), erro = $("erro"), tabela = $("tabela-pessoas");
const btnSalvar = $("btn-salvar"), btnCancelar = $("btn-cancelar"), titulo = $("titulo-form");
const campos = { nome: $("input-nome"), idade: $("input-idade"), altura: $("input-altura"), peso: $("input-peso") };
let pessoas = JSON.parse(localStorage.getItem("imc-pessoas") || "[]");
let editando = null;
const salvar = () => localStorage.setItem("imc-pessoas", JSON.stringify(pessoas));
const fmt = (n, c) => n.toLocaleString("pt-BR", { minimumFractionDigits: c, maximumFractionDigits: c });
const esc = (s) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const limparInvalidos = () => Object.values(campos).forEach((c) => c.classList.remove("invalido"));
const FAIXAS = [[18.5, "Abaixo do peso", "abaixo"], [25, "Peso normal", "normal"], [30, "Sobrepeso", "sobrepeso"],
    [35, "Obesidade grau I", "obesidade"], [40, "Obesidade grau II", "obesidade"], [Infinity, "Obesidade grau III", "obesidade"]];
    const classificar = (imc) => FAIXAS.find((f) => imc < f[0]);
    function validar() {
        const d = { nome: campos.nome.value.trim() };
            for (const k of ["idade", "altura", "peso"]) d[k] = parseFloat(campos[k].value.replace(",", "."));
                const regras = [
                        ["nome", d.nome, "Informe o nome."],
                                ["idade", Number.isInteger(d.idade) && d.idade >= 1 && d.idade <= 120, "A idade deve ser um inteiro entre 1 e 120."],
                                        ["altura", d.altura >= 0.5 && d.altura <= 2.5, "A altura deve estar entre 0,50 m e 2,50 m."],
                                                ["peso", d.peso >= 2 && d.peso <= 500, "O peso deve estar entre 2 kg e 500 kg."],
                                                    ];
                                                        limparInvalidos();
                                                            const falha = regras.find((r) => !r[1]);
                                                                erro.hidden = !falha;
                                                                    if (!falha) return d;
                                                                        erro.textContent = falha[2];
                                                                            campos[falha[0]].classList.add("invalido");
                                                                                campos[falha[0]].focus();
                                                                                }
                                                                                function renderizar() {
                                                                                    if (!pessoas.length) {
                                                                                            tabela.innerHTML = '<tr><td colspan="7" class="vazio">Nenhuma pessoa cadastrada ainda.</td></tr>';
                                                                                                    return;
                                                                                                        }
                                                                                                            tabela.innerHTML = pessoas.map((p) => {
                                                                                                                    const imc = p.peso / p.altura ** 2, [, texto, classe] = classificar(imc);
                                                                                                                            return `<tr class="${p.id === editando ? "em-edicao" : ""}">
                                                                                                                                        <td>${esc(p.nome)}</td><td>${p.idade} anos</td><td>${fmt(p.altura, 2)} m</td>
                                                                                                                                                    <td>${fmt(p.peso, 1)} kg</td><td>${fmt(imc, 1)}</td>
                                                                                                                                                                <td><span class="selo ${classe}">${texto}</span></td>
                                                                                                                                                                            <td class="acoes"><button type="button" data-acao="editar" data-id="${p.id}">Editar</button>
                                                                                                                                                                                        <button type="button" class="remover" data-acao="remover" data-id="${p.id}">Remover</button></td></tr>`;
                                                                                                                                                                                            }).join("");
                                                                                                                                                                                            }
                                                                                                                                                                                            function modo(id) {
                                                                                                                                                                                                editando = id;
                                                                                                                                                                                                    titulo.textContent = id ? "Editar pessoa" : "Nova pessoa";
                                                                                                                                                                                                        btnSalvar.textContent = id ? "Atualizar" : "Salvar";
                                                                                                                                                                                                            btnCancelar.hidden = !id;
                                                                                                                                                                                                                if (!id) { form.reset(); erro.hidden = true; }
                                                                                                                                                                                                                    limparInvalidos();
                                                                                                                                                                                                                        renderizar();
                                                                                                                                                                                                                        }
                                                                                                                                                                                                                        tabela.addEventListener("click", (e) => {
                                                                                                                                                                                                                            const { acao, id } = e.target.dataset;
                                                                                                                                                                                                                                const p = pessoas.find((x) => x.id === Number(id));
                                                                                                                                                                                                                                    if (acao === "editar") {
                                                                                                                                                                                                                                            for (const k in campos) campos[k].value = p[k];
                                                                                                                                                                                                                                                    modo(p.id);
                                                                                                                                                                                                                                                            campos.nome.focus();
                                                                                                                                                                                                                                                                } else if (acao === "remover" && confirm(`Remover "${p.nome}" da lista?`)) {
                                                                                                                                                                                                                                                                        pessoas = pessoas.filter((x) => x !== p);
                                                                                                                                                                                                                                                                                salvar();
                                                                                                                                                                                                                                                                                        modo(p.id === editando ? null : editando);
                                                                                                                                                                                                                                                                                            }
                                                                                                                                                                                                                                                                                            });
                                                                                                                                                                                                                                                                                            form.addEventListener("submit", (e) => {
                                                                                                                                                                                                                                                                                                e.preventDefault();
                                                                                                                                                                                                                                                                                                    const d = validar();
                                                                                                                                                                                                                                                                                                        if (!d) return;
                                                                                                                                                                                                                                                                                                            if (editando) pessoas = pessoas.map((p) => (p.id === editando ? { ...p, ...d } : p));
                                                                                                                                                                                                                                                                                                                else pessoas.push({ id: Date.now(), ...d });
                                                                                                                                                                                                                                                                                                                    salvar();
                                                                                                                                                                                                                                                                                                                        modo(null);
                                                                                                                                                                                                                                                                                                                        });
                                                                                                                                                                                                                                                                                                                        btnCancelar.addEventListener("click", () => modo(null));
                                                                                                                                                                                                                                                                                                                        renderizar();