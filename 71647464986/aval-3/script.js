// ---------- Estado ----------
let pessoas = [];
let contador = 0;
let ordem = null; // null | "asc" | "desc"

// ---------- Referências ao DOM ----------
const tabelaPessoas = document.getElementById("tabela-pessoas");
const form = document.getElementById("form-pessoa");
const inNome = document.getElementById("nome");
const inIdade = document.getElementById("idade");
const inAltura = document.getElementById("altura");
const inPeso = document.getElementById("peso");
const erro = document.getElementById("erro");
const ponteiro = document.getElementById("ponteiro");
const leitura = document.getElementById("leitura");
const filtro = document.getElementById("filtro");

// =========================================================
// INÍCIO: regras de negócio
// =========================================================
function gerarCodigo() {
  return ++contador;
  }

  function calcularIMC(peso, altura) {
    return peso / (altura * altura);
    }

    function classificarIMC(imc) {
      if (imc < 18.5) return { texto: "Abaixo do peso", classe: "abaixo", grupo: "abaixo" };
        if (imc < 25) return { texto: "Peso normal", classe: "normal", grupo: "normal" };
          if (imc < 30) return { texto: "Sobrepeso", classe: "sobrepeso", grupo: "sobrepeso" };
            if (imc < 35) return { texto: "Obesidade grau 1", classe: "ob1", grupo: "obesidade" };
              if (imc < 40) return { texto: "Obesidade grau 2", classe: "ob2", grupo: "obesidade" };
                return { texto: "Obesidade grau 3", classe: "ob3", grupo: "obesidade" };
                }

                function formatar(valor, casas = 2) {
                  return valor.toLocaleString("pt-BR", {
                      minimumFractionDigits: casas,
                          maximumFractionDigits: casas,
                            });
                            }
                            // FIM: regras de negócio
                            // =========================================================

                            // ---------- Tabela ----------
                            function criarCelula(texto) {
                              const td = document.createElement("td");
                                td.textContent = texto;
                                  return td;
                                  }

                                  function criarLinha(pessoa) {
                                    const tr = document.createElement("tr");
                                      tr.dataset.id = pessoa.id;

                                        const imc = calcularIMC(pessoa.peso, pessoa.altura);
                                          const c = classificarIMC(imc);

                                            tr.appendChild(criarCelula(pessoa.nome));
                                              tr.appendChild(criarCelula(pessoa.idade));
                                                tr.appendChild(criarCelula(formatar(pessoa.altura) + " m"));
                                                  tr.appendChild(criarCelula(formatar(pessoa.peso, 1) + " kg"));
                                                    tr.appendChild(criarCelula(formatar(imc)));

                                                      const tdClasse = document.createElement("td");
                                                        const selo = document.createElement("span");
                                                          selo.className = "selo " + c.classe;
                                                            selo.textContent = c.texto;
                                                              tdClasse.appendChild(selo);
                                                                tr.appendChild(tdClasse);

                                                                  const tdAcao = document.createElement("td");
                                                                    const btn = document.createElement("button");
                                                                      btn.className = "acao";
                                                                        btn.textContent = "Excluir";
                                                                          btn.dataset.id = pessoa.id;
                                                                            tdAcao.appendChild(btn);
                                                                              tr.appendChild(tdAcao);

                                                                                return tr;
                                                                                }

                                                                                function listaVisivel() {
                                                                                  let lista = pessoas.filter((p) => {
                                                                                      if (filtro.value === "todos") return true;
                                                                                          return classificarIMC(calcularIMC(p.peso, p.altura)).grupo === filtro.value;
                                                                                            });

                                                                                              if (ordem) {
                                                                                                  lista = [...lista].sort((a, b) => {
                                                                                                        const dif = calcularIMC(a.peso, a.altura) - calcularIMC(b.peso, b.altura);
                                                                                                              return ordem === "asc" ? dif : -dif;
                                                                                                                  });
                                                                                                                    }
                                                                                                                      return lista;
                                                                                                                      }

                                                                                                                      function render() {
                                                                                                                        tabelaPessoas.innerHTML = "";
                                                                                                                          const lista = listaVisivel();

                                                                                                                            if (lista.length === 0) {
                                                                                                                                const tr = document.createElement("tr");
                                                                                                                                    const td = document.createElement("td");
                                                                                                                                        td.colSpan = 7;
                                                                                                                                            td.className = "vazio";
                                                                                                                                                td.textContent = pessoas.length === 0
                                                                                                                                                      ? "Nenhuma pessoa cadastrada ainda"
                                                                                                                                                            : "Nenhum paciente nesse filtro";
                                                                                                                                                                tr.appendChild(td);
                                                                                                                                                                    tabelaPessoas.appendChild(tr);
                                                                                                                                                                        return;
                                                                                                                                                                          }

                                                                                                                                                                            lista.forEach((pessoa) => tabelaPessoas.appendChild(criarLinha(pessoa)));
                                                                                                                                                                            }

                                                                                                                                                                            // ---------- Medidor ao vivo ----------
                                                                                                                                                                            function atualizarMedidor() {
                                                                                                                                                                              const peso = parseFloat(inPeso.value);
                                                                                                                                                                                const altura = parseFloat(inAltura.value);

                                                                                                                                                                                  if (!(peso > 0 && altura > 0)) {
                                                                                                                                                                                      ponteiro.style.transform = "rotate(-90deg)";
                                                                                                                                                                                          leitura.textContent = "Preencha peso e altura";
                                                                                                                                                                                              return;
                                                                                                                                                                                                }

                                                                                                                                                                                                  const imc = calcularIMC(peso, altura);
                                                                                                                                                                                                    const pct = Math.min(1, Math.max(0, (imc - 15) / 30)); // escala 15 a 45
                                                                                                                                                                                                      ponteiro.style.transform = "rotate(" + (-90 + pct * 180) + "deg)";
                                                                                                                                                                                                        leitura.textContent = "IMC " + formatar(imc, 1) + " · " + classificarIMC(imc).texto;
                                                                                                                                                                                                        }

                                                                                                                                                                                                        // ---------- Formulário ----------
                                                                                                                                                                                                        function validar() {
                                                                                                                                                                                                          const nome = inNome.value.trim();
                                                                                                                                                                                                            const idade = parseInt(inIdade.value, 10);
                                                                                                                                                                                                              const altura = parseFloat(inAltura.value);
                                                                                                                                                                                                                const peso = parseFloat(inPeso.value);

                                                                                                                                                                                                                  if (nome.length < 2) return falha("Informe o nome do paciente.", inNome);
                                                                                                                                                                                                                    if (!(idade >= 1 && idade <= 120)) return falha("A idade deve estar entre 1 e 120.", inIdade);
                                                                                                                                                                                                                      if (!(altura >= 0.5 && altura <= 2.5)) return falha("Altura entre 0,50 e 2,50 m.", inAltura);
                                                                                                                                                                                                                        if (!(peso >= 2 && peso <= 500)) return falha("Peso entre 2 e 500 kg.", inPeso);

                                                                                                                                                                                                                          erro.textContent = "";
                                                                                                                                                                                                                            return { nome, idade, altura, peso };
                                                                                                                                                                                                                            }

                                                                                                                                                                                                                            function falha(mensagem, campo) {
                                                                                                                                                                                                                              erro.textContent = mensagem;
                                                                                                                                                                                                                                campo.focus();
                                                                                                                                                                                                                                  return null;
                                                                                                                                                                                                                                  }

                                                                                                                                                                                                                                  form.addEventListener("submit", (e) => {
                                                                                                                                                                                                                                    e.preventDefault();
                                                                                                                                                                                                                                      const dados = validar();
                                                                                                                                                                                                                                        if (!dados) return;

                                                                                                                                                                                                                                          pessoas.push({ id: gerarCodigo(), ...dados });
                                                                                                                                                                                                                                            form.reset();
                                                                                                                                                                                                                                              atualizarMedidor();
                                                                                                                                                                                                                                                render();
                                                                                                                                                                                                                                                });

                                                                                                                                                                                                                                                form.addEventListener("reset", () => {
                                                                                                                                                                                                                                                  erro.textContent = "";
                                                                                                                                                                                                                                                    setTimeout(atualizarMedidor, 0);
                                                                                                                                                                                                                                                    });

                                                                                                                                                                                                                                                    inPeso.addEventListener("input", atualizarMedidor);
                                                                                                                                                                                                                                                    inAltura.addEventListener("input", atualizarMedidor);
                                                                                                                                                                                                                                                    filtro.addEventListener("change", render);

                                                                                                                                                                                                                                                    document.getElementById("ordenar").addEventListener("click", () => {
                                                                                                                                                                                                                                                      ordem = ordem === "asc" ? "desc" : "asc";
                                                                                                                                                                                                                                                        render();
                                                                                                                                                                                                                                                        });

                                                                                                                                                                                                                                                        tabelaPessoas.addEventListener("click", (e) => {
                                                                                                                                                                                                                                                          const btn = e.target.closest("button[data-id]");
                                                                                                                                                                                                                                                            if (!btn) return;
                                                                                                                                                                                                                                                              pessoas = pessoas.filter((p) => p.id !== Number(btn.dataset.id));
                                                                                                                                                                                                                                                                render();
                                                                                                                                                                                                                                                                });

                                                                                                                                                                                                                                                                // ---------- Início ----------
                                                                                                                                                                                                                                                                render();