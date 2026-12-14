let pacientes = JSON.parse(localStorage.getItem('imc_pacientes') || '[]');
let editando = -1;

function classificar(imc){
  if(imc < 18.5) return {txt:'Abaixo do peso', cls:'abaixo', dica:'Procure orientação nutricional para ganho de peso saudável.'};
    if(imc < 25) return {txt:'Peso normal', cls:'normal', dica:'Parabéns! Mantenha alimentação equilibrada e atividade física.'};
      if(imc < 30) return {txt:'Sobrepeso', cls:'sobre', dica:'Atenção: ajuste na alimentação e exercícios ajudam a voltar ao peso ideal.'};
        if(imc < 35) return {txt:'Obesidade Grau I', cls:'ob1', dica:'Recomendado acompanhamento médico e nutricional.'};
          if(imc < 40) return {txt:'Obesidade Grau II', cls:'ob2', dica:'Procure acompanhamento médico - risco aumentado para doenças.'};
            return {txt:'Obesidade Grau III', cls:'ob3', dica:'Procure acompanhamento médico urgente.'};
            }

            function salvar(){
              const nome = document.getElementById('nome').value.trim();
                const idade = +document.getElementById('idade').value;
                  const peso = parseFloat(document.getElementById('peso').value);
                    const altura = parseFloat(document.getElementById('altura').value);
                      if(!nome || !idade || !peso || !altura) return alert('Preencha todos os campos!');
                        if(altura > 3) return alert('Coloque a altura em metros, ex: 1.75');

                          const imc = peso / (altura * altura);
                            const dados = { nome, idade, peso, altura, imc: imc.toFixed(2) };

                              if(editando >= 0){ pacientes[editando] = dados; editando = -1; }
                                else { pacientes.push(dados); }

                                  localStorage.setItem('imc_pacientes', JSON.stringify(pacientes));
                                    limparForm();
                                      render();
                                      }

                                      function limparForm(){
                                        ['nome','idade','peso','altura'].forEach(id => document.getElementById(id).value = '');
                                        }

                                        function apagar(index){
                                          if(confirm('Deseja apagar este paciente?')){
                                              pacientes.splice(index, 1);
                                                  localStorage.setItem('imc_pacientes', JSON.stringify(pacientes));
                                                      render();
                                                        }
                                                        }

                                                        function apagarTudo(){
                                                          if(confirm('Apagar TODOS os pacientes?')){
                                                              pacientes = [];
                                                                  localStorage.removeItem('imc_pacientes');
                                                                      render();
                                                                        }
                                                                        }

                                                                        function editar(index){
                                                                          const p = pacientes[index];
                                                                            document.getElementById('nome').value = p.nome;
                                                                              document.getElementById('idade').value = p.idade;
                                                                                document.getElementById('peso').value = p.peso;
                                                                                  document.getElementById('altura').value = p.altura;
                                                                                    editando = index;
                                                                                      window.scrollTo({top:0, behavior:'smooth'});
                                                                                      }

                                                                                      function exportar(){
                                                                                        let csv = 'Nome,Idade,Peso,Altura,IMC,Classificacao\n';
                                                                                          pacientes.forEach(p => {
                                                                                              csv += `${p.nome},${p.idade},${p.peso},${p.altura},${p.imc},${classificar(p.imc).txt}\n`;
                                                                                                });
                                                                                                  const blob = new Blob([csv], {type:'text/csv'});
                                                                                                    const a = document.createElement('a');
                                                                                                      a.href = URL.createObjectURL(blob);
                                                                                                        a.download = 'pacientes_imc.csv';
                                                                                                          a.click();
                                                                                                          }

                                                                                                          function render(){
                                                                                                            const busca = document.getElementById('busca').value.toLowerCase();
                                                                                                              const filtro = document.getElementById('filtro').value;
                                                                                                                const tbody = document.getElementById('tabela');
                                                                                                                  tbody.innerHTML = '';

                                                                                                                    let filtrados = pacientes.filter((p, i) => {
                                                                                                                        const okBusca = p.nome.toLowerCase().includes(busca);
                                                                                                                            const okFiltro = !filtro || classificar(p.imc).txt === filtro;
                                                                                                                                return okBusca && okFiltro;
                                                                                                                                  });

                                                                                                                                    document.getElementById('vazio').style.display = filtrados.length ? 'none' : 'block';
                                                                                                                                      document.getElementById('total').innerText = pacientes.length;
                                                                                                                                        document.getElementById('media').innerText = pacientes.length ? (pacientes.reduce((s,p)=> s + parseFloat(p.imc),0)/pacientes.length).toFixed(1) : '0';
                                                                                                                                          document.getElementById('normais').innerText = pacientes.filter(p => classificar(p.imc).txt === 'Peso normal').length;

                                                                                                                                            filtrados.forEach((p) => {
                                                                                                                                                const realIndex = pacientes.indexOf(p);
                                                                                                                                                    const c = classificar(p.imc);
                                                                                                                                                        tbody.innerHTML += `<tr>
                                                                                                                                                              <td><b>${p.nome}</b><br><small>${c.dica}</small></td>
                                                                                                                                                                    <td>${p.idade} anos</td>
                                                                                                                                                                          <td>${p.peso} kg / ${p.altura} m</td>
                                                                                                                                                                                <td><b>${p.imc}</b></td>
                                                                                                                                                                                      <td><span class="badge ${c.cls}">${c.txt}</span></td>
                                                                                                                                                                                            <td>
                                                                                                                                                                                                    <button class="btn-edit" onclick="editar(${realIndex})">Editar</button>
                                                                                                                                                                                                            <button class="btn-del" onclick="apagar(${realIndex})">Apagar</button>
                                                                                                                                                                                                                  </td>
                                                                                                                                                                                                                      </tr>`;
                                                                                                                                                                                                                        });
                                                                                                                                                                                                                        }

                                                                                                                                                                                                                        render();