let pessoas = [];
let contadorCodigo = 0;
let tabelaPessoas = document.getElementById("tabela-pessoas");

// 7. GERAÇÃO AUTOMÁTICA DE IDENTIFICADOR
function gerarCodigo() {
  return ++contadorCodigo;
  }

  // 9. CRIAÇÃO DE LINHAS E CÉLULAS
  function criarCelula(texto) {
    let td = document.createElement("td");
      td.textContent = texto;
        return td;
        }

        function criarLinha(pessoa) {
          let tr = document.createElement("tr");
            tr.dataset.id = pessoa.id;

              let imc = calcularIMC(pessoa.peso, pessoa.altura);
                let classificacao = classificarIMC(imc);

                  tr.appendChild(criarCelula(pessoa.nome));
                    tr.appendChild(criarCelula(pessoa.idade));
                      tr.appendChild(criarCelula(formatar(pessoa.altura, 2)));
                        tr.appendChild(criarCelula(formatar(pessoa.peso, 1)));
                          tr.appendChild(criarCelula(formatar(imc, 2)));

                            let tdClass = criarCelula(classificacao.texto);
                              tdClass.className = classificacao.classe;
                                tr.appendChild(tdClass);

                                  tr.appendChild(criarCelula("—")); // Ações - Parte 2
                                    return tr;
                                    }

                                    // 10. FUNÇÃO RENDER
                                    function render() {
                                      tabelaPessoas.innerHTML = "";

                                        if (pessoas.length === 0) {
                                            let tr = document.createElement("tr");
                                                let td = document.createElement("td");
                                                    td.colSpan = 7;
                                                        td.className = "vazio";
                                                            td.textContent = "Nenhuma pessoa cadastrada ainda";
                                                                tr.appendChild(td);
                                                                    tabelaPessoas.appendChild(tr);
                                                                        return;
                                                                          }

                                                                            pessoas.forEach(function(pessoa) {
                                                                                tabelaPessoas.appendChild(criarLinha(pessoa));
                                                                                  });
                                                                                  }

                                                                                  // 12. FUNÇÕES DE NEGÓCIO - INÍCIO
                                                                                  // 13. CÁLCULO DO IMC
                                                                                  function calcularIMC(peso, altura) {
                                                                                    return peso / (altura * altura);
                                                                                    }

                                                                                    // 14. CLASSIFICAÇÃO DO IMC
                                                                                    function classificarIMC(imc) {
                                                                                      if (imc < 18.5) return { texto: "Abaixo do peso", classe: "abaixo" };
                                                                                        if (imc < 25) return { texto: "Peso normal", classe: "normal" };
                                                                                          if (imc < 30) return { texto: "Sobrepeso", classe: "sobrepeso" };
                                                                                            if (imc < 35) return { texto: "Obesidade grau 1", classe: "obesidade" };
                                                                                              if (imc < 40) return { texto: "Obesidade grau 2", classe: "obesidade" };
                                                                                                return { texto: "Obesidade grau 3", classe: "obesidade" };
                                                                                                }

                                                                                                // 15. FORMATAÇÃO
                                                                                                function formatar(valor, casas) {
                                                                                                  return valor.toLocaleString("pt-BR", {
                                                                                                      minimumFractionDigits: casas,
                                                                                                          maximumFractionDigits: casas
                                                                                                            });
                                                                                                            }
                                                                                                            // 12. FUNÇÕES DE NEGÓCIO - FIM

                                                                                                            // Salvar - já deixa funcionando pra Parte 2
                                                                                                            document.getElementById("form-pessoa").addEventListener("submit", function(e) {
                                                                                                              e.preventDefault();
                                                                                                                let nome = document.getElementById("nome").value;
                                                                                                                  let idade = Number(document.getElementById("idade").value);
                                                                                                                    let altura = Number(document.getElementById("altura").value);
                                                                                                                      let peso = Number(document.getElementById("peso").value);
                                                                                                                        let erro = document.getElementById("erro");

                                                                                                                          if (!nome || !idade || !altura || !peso) {
                                                                                                                              erro.textContent = "Preencha todos os campos!";
                                                                                                                                  return;
                                                                                                                                    }
                                                                                                                                      erro.textContent = "";

                                                                                                                                        pessoas.push({ id: gerarCodigo(), nome, idade, altura, peso });
                                                                                                                                          this.reset();
                                                                                                                                            render();
                                                                                                                                            });

                                                                                                                                            document.getElementById("cancelar").addEventListener("click", function() {
                                                                                                                                              document.getElementById("form-pessoa").reset();
                                                                                                                                                document.getElementById("erro").textContent = "";
                                                                                                                                                });

                                                                                                                                                // 11. CHAMADA DO RENDER
                                                                                                                                                render();