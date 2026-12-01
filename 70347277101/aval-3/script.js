let pessoas = [];
let editandoId = null;

const form = document.getElementById('formIMC');
const lista = document.getElementById('listaPessoas');
const pesquisa = document.getElementById('pesquisa');

function calcularIMC(peso, altura) {
  return peso / (altura * altura);
  }

  function classificar(imc) {
    if (imc < 18.5) return 'Abaixo do peso';
      if (imc < 25) return 'Peso normal';
        if (imc < 30) return 'Sobrepeso';
          if (imc < 35) return 'Obesidade I';
            if (imc < 40) return 'Obesidade II';
              return 'Obesidade III';
              }

              function renderizar(filtro = '') {
                lista.innerHTML = '';
                  const filtradas = pessoas.filter(p => p.nome.toLowerCase().includes(filtro.toLowerCase()));

                    filtradas.forEach(p => {
                        const imc = calcularIMC(p.peso, p.altura);
                            const tr = document.createElement('tr');
                                tr.innerHTML = `
                                      <td>${p.nome}</td>
                                            <td>${p.idade}</td>
                                                  <td>${p.peso} kg</td>
                                                        <td>${p.altura} m</td>
                                                              <td>${imc.toFixed(2)}</td>
                                                                    <td>${classificar(imc)}</td>
                                                                          <td>
                                                                                  <button class="btn-editar" onclick="editar(${p.id})">Editar</button>
                                                                                          <button class="btn-excluir" onclick="excluir(${p.id})">Excluir</button>
                                                                                                </td>`;
                                                                                                    lista.appendChild(tr);
                                                                                                      });

                                                                                                        // Dashboard
                                                                                                          document.getElementById('totalPessoas').textContent = pessoas.length;
                                                                                                            const media = pessoas.length ? pessoas.reduce((s, p) => s + calcularIMC(p.peso, p.altura), 0) / pessoas.length : 0;
                                                                                                              document.getElementById('imcMedio').textContent = media.toFixed(2);
                                                                                                                document.getElementById('ultimoCadastro').textContent = pessoas.length ? pessoas[pessoas.length - 1].nome : 'Nenhum';
                                                                                                                }

                                                                                                                form.addEventListener('submit', (e) => {
                                                                                                                  e.preventDefault();
                                                                                                                    const dados = {
                                                                                                                        id: editandoId || Date.now(),
                                                                                                                            nome: document.getElementById('nome').value,
                                                                                                                                idade: Number(document.getElementById('idade').value),
                                                                                                                                    peso: Number(document.getElementById('peso').value),
                                                                                                                                        altura: Number(document.getElementById('altura').value),
                                                                                                                                          };

                                                                                                                                            if (editandoId) {
                                                                                                                                                pessoas = pessoas.map(p => p.id === editandoId ? dados : p);
                                                                                                                                                    editandoId = null;
                                                                                                                                                        document.getElementById('tituloFormulario').textContent = 'Cadastrar Pessoa';
                                                                                                                                                            document.getElementById('btnCancelar').hidden = true;
                                                                                                                                                              } else {
                                                                                                                                                                  pessoas.push(dados);
                                                                                                                                                                    }

                                                                                                                                                                      form.reset();
                                                                                                                                                                        renderizar();
                                                                                                                                                                        });

                                                                                                                                                                        function editar(id) {
                                                                                                                                                                          const p = pessoas.find(x => x.id === id);
                                                                                                                                                                            document.getElementById('nome').value = p.nome;
                                                                                                                                                                              document.getElementById('idade').value = p.idade;
                                                                                                                                                                                document.getElementById('peso').value = p.peso;
                                                                                                                                                                                  document.getElementById('altura').value = p.altura;
                                                                                                                                                                                    editandoId = id;
                                                                                                                                                                                      document.getElementById('tituloFormulario').textContent = 'Editar Pessoa';
                                                                                                                                                                                        document.getElementById('btnCancelar').hidden = false;
                                                                                                                                                                                        }

                                                                                                                                                                                        function excluir(id) {
                                                                                                                                                                                          pessoas = pessoas.filter(p => p.id !== id);
                                                                                                                                                                                            renderizar();
                                                                                                                                                                                            }

                                                                                                                                                                                            function cancelarEdicao() {
                                                                                                                                                                                              editandoId = null;
                                                                                                                                                                                                form.reset();
                                                                                                                                                                                                  document.getElementById('tituloFormulario').textContent = 'Cadastrar Pessoa';
                                                                                                                                                                                                    document.getElementById('btnCancelar').hidden = true;
                                                                                                                                                                                                    }

                                                                                                                                                                                                    pesquisa.addEventListener('input', () => renderizar(pesquisa.value));
                                                                                                                                                                                                    renderizar();