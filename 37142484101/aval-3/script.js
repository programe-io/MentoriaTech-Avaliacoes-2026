const form = document.getElementById('form-pessoa');
const inputNome = document.getElementById('input-nome');
const inputIdade = document.getElementById('input-idade');
const inputAltura = document.getElementById('input-altura');
const inputPeso = document.getElementById('input-peso');
const tabela = document.getElementById('tabela-pessoas');
const erro = document.getElementById('erro');
const btnCancelar = document.getElementById('btn-cancelar');
const tituloForm = document.getElementById('titulo-form');

let pessoas = [];
let editandoIndex = -1;

function calcularIMC(peso, altura) {
  return peso / (altura * altura);
  }

  // Retorna o texto E a classe do selo que o seu CSS já espera
  function classificar(imc) {
    if (imc < 18.5) return { texto: 'Abaixo do peso', classe: 'abaixo' };
      if (imc < 25) return { texto: 'Peso normal', classe: 'normal' };
        if (imc < 30) return { texto: 'Sobrepeso', classe: 'sobrepeso' };
          return { texto: 'Obesidade', classe: 'obesidade' };
          }

          function mostrarErro(msg, campo) {
            erro.textContent = msg;
              erro.hidden = false;
                if (campo) campo.classList.add('invalido');
                }

                function limparErros() {
                  erro.hidden = true;
                    erro.textContent = '';
                      [inputNome, inputIdade, inputAltura, inputPeso].forEach(i => i.classList.remove('invalido'));
                      }

                      function renderizar() {
                        tabela.innerHTML = '';

                          if (pessoas.length === 0) {
                              tabela.innerHTML = `<tr><td class="vazio" colspan="7">Nenhum paciente cadastrado ainda.</td></tr>`;
                                  return;
                                    }

                                      pessoas.forEach((pessoa, index) => {
                                          const imc = calcularIMC(pessoa.peso, pessoa.altura);
                                              const classificacao = classificar(imc);

                                                  const tr = document.createElement('tr');
                                                      if (index === editandoIndex) tr.classList.add('em-edicao');

                                                          tr.innerHTML = `
                                                                <td>${pessoa.nome}</td>
                                                                      <td>${pessoa.idade} anos</td>
                                                                            <td>${pessoa.altura.toFixed(2)} m</td>
                                                                                  <td>${pessoa.peso.toFixed(1)} kg</td>
                                                                                        <td><strong>${imc.toFixed(2)}</strong></td>
                                                                                              <td><span class="selo ${classificacao.classe}">${classificacao.texto}</span></td>
                                                                                                    <td class="acoes">
                                                                                                            <button type="button" onclick="editar(${index})">Editar</button>
                                                                                                                    <button type="button" class="remover" onclick="remover(${index})">Remover</button>
                                                                                                                          </td>
                                                                                                                              `;
                                                                                                                                  tabela.appendChild(tr);
                                                                                                                                    });
                                                                                                                                    }

                                                                                                                                    form.addEventListener('submit', (e) => {
                                                                                                                                      e.preventDefault();
                                                                                                                                        limparErros();

                                                                                                                                          const nome = inputNome.value.trim();
                                                                                                                                            const idade = Number(inputIdade.value);
                                                                                                                                              const altura = Number(inputAltura.value);
                                                                                                                                                const peso = Number(inputPeso.value);

                                                                                                                                                  if (!nome) return mostrarErro('Preencha o nome.', inputNome);
                                                                                                                                                    if (!idade || idade < 1 || idade > 120) return mostrarErro('Idade inválida (1 a 120).', inputIdade);
                                                                                                                                                      if (!altura || altura < 0.5 || altura > 2.5) return mostrarErro('Altura inválida. Use em metros, ex: 1.70', inputAltura);
                                                                                                                                                        if (!peso || peso < 2 || peso > 500) return mostrarErro('Peso inválido.', inputPeso);

                                                                                                                                                          const pessoa = { nome, idade, altura, peso };

                                                                                                                                                            if (editandoIndex >= 0) {
                                                                                                                                                                pessoas[editandoIndex] = pessoa;
                                                                                                                                                                    cancelarEdicao();
                                                                                                                                                                      } else {
                                                                                                                                                                          pessoas.push(pessoa);
                                                                                                                                                                            }

                                                                                                                                                                              form.reset();
                                                                                                                                                                                renderizar();
                                                                                                                                                                                });

                                                                                                                                                                                function editar(index) {
                                                                                                                                                                                  const pessoa = pessoas[index];
                                                                                                                                                                                    inputNome.value = pessoa.nome;
                                                                                                                                                                                      inputIdade.value = pessoa.idade;
                                                                                                                                                                                        inputAltura.value = pessoa.altura;
                                                                                                                                                                                          inputPeso.value = pessoa.peso;

                                                                                                                                                                                            editandoIndex = index;
                                                                                                                                                                                              tituloForm.textContent = 'Editar pessoa';
                                                                                                                                                                                                btnCancelar.hidden = false;
                                                                                                                                                                                                  renderizar();
                                                                                                                                                                                                  }

                                                                                                                                                                                                  function remover(index) {
                                                                                                                                                                                                    pessoas.splice(index, 1);
                                                                                                                                                                                                      if (editandoIndex === index) cancelarEdicao();
                                                                                                                                                                                                        renderizar();
                                                                                                                                                                                                        }

                                                                                                                                                                                                        function cancelarEdicao() {
                                                                                                                                                                                                          form.reset();
                                                                                                                                                                                                            editandoIndex = -1;
                                                                                                                                                                                                              tituloForm.textContent = 'Nova pessoa';
                                                                                                                                                                                                                btnCancelar.hidden = true;
                                                                                                                                                                                                                  limparErros();
                                                                                                                                                                                                                    renderizar();
                                                                                                                                                                                                                    }

                                                                                                                                                                                                                    btnCancelar.addEventListener('click', cancelarEdicao);

                                                                                                                                                                                                                    renderizar();