const form = document.getElementById('form-imc');
const inputNome = document.getElementById('nome');
const inputIdade = document.getElementById('idade');
const inputAltura = document.getElementById('altura');
const inputPeso = document.getElementById('peso');
const btnSalvar = document.getElementById('btn-salvar');
const tabelaCorpo = document.getElementById('tabela-corpo');
const mensagemVazia = document.getElementById('mensagem-vazia');

let pessoas = JSON.parse(localStorage.getItem('pessoas_imc')) || [];
let indiceEdicao = null;

function calcularClassificacaoIMC(peso, altura) {
  const imc = peso / (altura * altura);
    const imcFormatado = imc.toFixed(1);

      if (imc < 18.5) return `${imcFormatado} - Abaixo do peso`;
        if (imc < 25) return `${imcFormatado} - Peso normal`;
          if (imc < 30) return `${imcFormatado} - Sobrepeso`;
            if (imc < 35) return `${imcFormatado} - Obesidade Grau I`;
              if (imc < 40) return `${imcFormatado} - Obesidade Grau II`;
                return `${imcFormatado} - Obesidade Grau III`;
                }

                function renderizarTabela() {
                  tabelaCorpo.innerHTML = '';

                    if (pessoas.length === 0) {
                        mensagemVazia.style.display = 'block';
                            return;
                              }

                                mensagemVazia.style.display = 'none';

                                  pessoas.forEach((pessoa, index) => {
                                      const tr = document.createElement('tr');
                                          tr.innerHTML = `
                                                <td>${pessoa.nome}</td>
                                                      <td>${pessoa.idade} anos</td>
                                                            <td>${pessoa.altura.toFixed(2)} m</td>
                                                                  <td>${pessoa.peso.toFixed(1)} kg</td>
                                                                        <td>${pessoa.classificacao}</td>
                                                                              <td>
                                                                                      <button class="btn-acao" onclick="editarPessoa(${index})">Editar</button>
                                                                                              <button class="btn-acao btn-excluir" onclick="excluirPessoa(${index})">Excluir</button>
                                                                                                    </td>
                                                                                                        `;
                                                                                                            tabelaCorpo.appendChild(tr);
                                                                                                              });
                                                                                                              }

                                                                                                              form.addEventListener('submit', (event) => {
                                                                                                                event.preventDefault();

                                                                                                                  const nome = inputNome.value.trim();
                                                                                                                    const idade = parseInt(inputIdade.value, 10);
                                                                                                                      const altura = parseFloat(inputAltura.value);
                                                                                                                        const peso = parseFloat(inputPeso.value);
                                                                                                                          const classificacao = calcularClassificacaoIMC(peso, altura);

                                                                                                                            const novaPessoa = { nome, idade, altura, peso, classificacao };

                                                                                                                              if (indiceEdicao !== null) {
                                                                                                                                  pessoas[indiceEdicao] = novaPessoa;
                                                                                                                                      indiceEdicao = null;
                                                                                                                                          btnSalvar.textContent = 'Salvar';
                                                                                                                                            } else {
                                                                                                                                                pessoas.push(novaPessoa);
                                                                                                                                                  }

                                                                                                                                                    localStorage.setItem('pessoas_imc', JSON.stringify(pessoas));
                                                                                                                                                      form.reset();
                                                                                                                                                        renderizarTabela();
                                                                                                                                                        });

                                                                                                                                                        window.editarPessoa = function(index) {
                                                                                                                                                          const pessoa = pessoas[index];
                                                                                                                                                            inputNome.value = pessoa.nome;
                                                                                                                                                              inputIdade.value = pessoa.idade;
                                                                                                                                                                inputAltura.value = pessoa.altura;
                                                                                                                                                                  inputPeso.value = pessoa.peso;

                                                                                                                                                                    indiceEdicao = index;
                                                                                                                                                                      btnSalvar.textContent = 'Atualizar';
                                                                                                                                                                        inputNome.focus();
                                                                                                                                                                        };

                                                                                                                                                                        window.excluirPessoa = function(index) {
                                                                                                                                                                          pessoas.splice(index, 1);
                                                                                                                                                                            localStorage.setItem('pessoas_imc', JSON.stringify(pessoas));
                                                                                                                                                                              renderizarTabela();
                                                                                                                                                                              };

                                                                                                                                                                              // Inicializa a tabela ao carregar a página
                                                                                                                                                                              renderizarTabela();
                                                                                                                                                                              