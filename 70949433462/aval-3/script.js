const $ = (id) => document.getElementById(id);
const CHAVE = "pacientesIMC";
let pacientes = [];
let editando = null; // id do paciente em edição

try { pacientes = JSON.parse(localStorage.getItem(CHAVE)) || []; } catch (e) {}

const salvarDados = () => {
  try { localStorage.setItem(CHAVE, JSON.stringify(pacientes)); } catch (e) {}
  };
  const numero = (texto) => Number(texto.trim().replace(",", "."));
  const formatar = (n) => n.toFixed(1).replace(".", ",");

  function analisar({ idade, peso, altura }) {
    const imc = peso / altura ** 2;
      if (idade < 20) {
          return { imc, grupo: "infantil", texto: "Menor de 20 anos",
                dica: "Avaliar pela curva de IMC por idade e sexo (OMS)." };
                  }
                    // 60 anos ou mais: critério de Lipschitz. Adultos: critério da OMS.
                      const idoso = idade >= 60;
                        const min = idoso ? 22 : 18.5;
                          const max = idoso ? 27 : 25;
                            let grupo = "normal", texto = "Peso normal", dica = "Manter hábitos saudáveis.";
                              if (imc < min) {
                                  grupo = "baixo"; texto = "Baixo peso"; dica = "Recomenda-se avaliação nutricional.";
                                    } else if (idoso && imc > max) {
                                        grupo = "sobre"; texto = "Sobrepeso"; dica = "Acompanhar alimentação e atividade física.";
                                          } else if (!idoso && imc >= 30) {
                                              grupo = "obeso";
                                                  texto = "Obesidade grau " + (imc >= 40 ? "III" : imc >= 35 ? "II" : "I");
                                                      dica = "Recomenda-se acompanhamento médico.";
                                                        } else if (!idoso && imc >= max) {
                                                            grupo = "sobre"; texto = "Sobrepeso"; dica = "Acompanhar alimentação e atividade física.";
                                                              }
                                                                const faixa = `${formatar(min * altura ** 2)} a ${formatar((idoso ? max : 24.9) * altura ** 2)} kg`;
                                                                  return { imc, grupo, texto, dica: `${dica} Peso de referência: ${faixa}.` };
                                                                  }

                                                                  // textContent evita que um nome digitado vire código HTML
                                                                  function preencher(elemento, p) {
                                                                    const r = analisar(p);
                                                                      elemento.className = r.grupo;
                                                                        const linhas = [
                                                                            p.nome,
                                                                                `${p.idade} anos, ${formatar(p.peso)} kg, ${p.altura.toFixed(2).replace(".", ",")} m`,
                                                                                    `IMC ${formatar(r.imc)}: ${r.texto}`,
                                                                                        r.dica
                                                                                          ];
                                                                                            elemento.replaceChildren(...linhas.map((texto, i) => {
                                                                                                const linha = document.createElement(i === 0 ? "strong" : "p");
                                                                                                    linha.textContent = texto;
                                                                                                        return linha;
                                                                                                          }));
                                                                                                          }

                                                                                                          function botao(texto, classe, acao) {
                                                                                                            const b = document.createElement("button");
                                                                                                              b.textContent = texto;
                                                                                                                b.className = classe;
                                                                                                                  b.onclick = acao;
                                                                                                                    return b;
                                                                                                                    }

                                                                                                                    function listar() {
                                                                                                                      const busca = $("busca").value.toLowerCase();
                                                                                                                        const filtro = $("filtro").value;
                                                                                                                          const visiveis = pacientes.filter((p) =>
                                                                                                                              p.nome.toLowerCase().includes(busca) && (!filtro || analisar(p).grupo === filtro));

                                                                                                                                $("lista").replaceChildren(...visiveis.map((p) => {
                                                                                                                                    const li = document.createElement("li");
                                                                                                                                        preencher(li, p);
                                                                                                                                            li.append(botao("Editar", "secundario", () => editar(p)), botao("Apagar", "perigo", () => apagar(p)));
                                                                                                                                                return li;
                                                                                                                                                  }));

                                                                                                                                                    const normais = pacientes.filter((p) => analisar(p).grupo === "normal").length;
                                                                                                                                                      $("resumo").textContent = pacientes.length
                                                                                                                                                          ? `Total: ${pacientes.length}. Com peso normal: ${normais}. Exibindo: ${visiveis.length}.`
                                                                                                                                                              : "Nenhum paciente cadastrado. Preencha o formulário para começar.";
                                                                                                                                                              }

                                                                                                                                                              function reiniciarForm() {
                                                                                                                                                                editando = null;
                                                                                                                                                                  $("form").reset();
                                                                                                                                                                    $("erro").textContent = "";
                                                                                                                                                                      $("tituloForm").textContent = "Novo paciente";
                                                                                                                                                                        $("salvar").textContent = "Calcular e salvar";
                                                                                                                                                                          $("cancelar").hidden = true;
                                                                                                                                                                          }

                                                                                                                                                                          function editar(p) {
                                                                                                                                                                            editando = p.id;
                                                                                                                                                                              $("nome").value = p.nome;
                                                                                                                                                                                $("idade").value = p.idade;
                                                                                                                                                                                  $("peso").value = p.peso;
                                                                                                                                                                                    $("altura").value = p.altura;
                                                                                                                                                                                      $("tituloForm").textContent = "Editar paciente";
                                                                                                                                                                                        $("salvar").textContent = "Salvar alterações";
                                                                                                                                                                                          $("cancelar").hidden = false;
                                                                                                                                                                                            $("nome").focus();
                                                                                                                                                                                            }

                                                                                                                                                                                            function apagar(p) {
                                                                                                                                                                                              if (!confirm(`Apagar o paciente ${p.nome}?`)) return;
                                                                                                                                                                                                pacientes = pacientes.filter((x) => x.id !== p.id);
                                                                                                                                                                                                  if (editando === p.id) reiniciarForm();
                                                                                                                                                                                                    $("resultado").hidden = true;
                                                                                                                                                                                                      salvarDados();
                                                                                                                                                                                                        listar();
                                                                                                                                                                                                        }

                                                                                                                                                                                                        $("form").onsubmit = (evento) => {
                                                                                                                                                                                                          evento.preventDefault();
                                                                                                                                                                                                            const p = {
                                                                                                                                                                                                                id: editando ?? Date.now(),
                                                                                                                                                                                                                    nome: $("nome").value.trim(),
                                                                                                                                                                                                                        idade: Number($("idade").value),
                                                                                                                                                                                                                            peso: numero($("peso").value),
                                                                                                                                                                                                                                altura: numero($("altura").value)
                                                                                                                                                                                                                                  };
                                                                                                                                                                                                                                    if (p.altura > 3) p.altura /= 100; // aceita altura em cm

                                                                                                                                                                                                                                      if (!p.nome || !(p.peso > 0 && p.peso <= 500) || !(p.altura >= 0.4 && p.altura <= 2.6)) {
                                                                                                                                                                                                                                          $("erro").textContent = "Confira o nome, o peso (até 500 kg) e a altura (ex.: 1,75).";
                                                                                                                                                                                                                                              return;
                                                                                                                                                                                                                                                }
                                                                                                                                                                                                                                                  const i = pacientes.findIndex((x) => x.id === p.id);
                                                                                                                                                                                                                                                    if (i >= 0) pacientes[i] = p; else pacientes.unshift(p);
                                                                                                                                                                                                                                                      salvarDados();
                                                                                                                                                                                                                                                        reiniciarForm();
                                                                                                                                                                                                                                                          preencher($("resultado"), p);
                                                                                                                                                                                                                                                            $("resultado").hidden = false;
                                                                                                                                                                                                                                                              listar();
                                                                                                                                                                                                                                                              };

                                                                                                                                                                                                                                                              $("cancelar").onclick = reiniciarForm;
                                                                                                                                                                                                                                                              $("busca").oninput = listar;
                                                                                                                                                                                                                                                              $("filtro").onchange = listar;

                                                                                                                                                                                                                                                              $("limpar").onclick = () => {
                                                                                                                                                                                                                                                                if (!pacientes.length || !confirm("Apagar TODOS os pacientes?")) return;
                                                                                                                                                                                                                                                                  pacientes = [];
                                                                                                                                                                                                                                                                    salvarDados();
                                                                                                                                                                                                                                                                      reiniciarForm();
                                                                                                                                                                                                                                                                        $("resultado").hidden = true;
                                                                                                                                                                                                                                                                          listar();
                                                                                                                                                                                                                                                                          };

                                                                                                                                                                                                                                                                          $("exportar").onclick = () => {
                                                                                                                                                                                                                                                                            if (!pacientes.length) return alert("Não há pacientes para exportar.");
                                                                                                                                                                                                                                                                              const linhas = pacientes.map((p) => {
                                                                                                                                                                                                                                                                                  const r = analisar(p);
                                                                                                                                                                                                                                                                                      const nome = p.nome.replace(/^[=+\-@]/, "'$&").replace(/"/g, '""');
                                                                                                                                                                                                                                                                                          return `"${nome}";${p.idade};${formatar(p.peso)};${p.altura.toFixed(2).replace(".", ",")};${formatar(r.imc)};${r.texto}`;
                                                                                                                                                                                                                                                                                            });
                                                                                                                                                                                                                                                                                              const csv = "\uFEFFNome;Idade;Peso;Altura;IMC;Classificação\n" + linhas.join("\n");
                                                                                                                                                                                                                                                                                                const link = document.createElement("a");
                                                                                                                                                                                                                                                                                                  link.href = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
                                                                                                                                                                                                                                                                                                    link.download = "pacientes_imc.csv";
                                                                                                                                                                                                                                                                                                      link.click();
                                                                                                                                                                                                                                                                                                      };

                                                                                                                                                                                                                                                                                                      listar();