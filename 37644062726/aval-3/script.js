let pacientes = []
document.getElementById('formPaciente').addEventListener('submit', function(e) {
  e.preventDefault()
    let nome = document.getElementById('nome').value.trim()
      let peso = Number(document.getElementById('peso').value)
        let altura = Number(document.getElementById('altura').value)
          let msg = document.getElementById('mensagem-erro')
            if (nome.length < 5) { msg.textContent = "❌ Nome precisa ter no mínimo 5 caracteres!"; return }
              if (!peso || peso <= 0 || !altura || altura <= 0) { msg.textContent = "❌ Informe peso e altura válidos!"; return }
                msg.textContent = ""
                  let imc = peso / (altura * altura)
                    let classificacao = ""
                      if (imc < 18.5) classificacao = "Abaixo do peso"
                        else if (imc < 25) classificacao = "Peso normal ✅"
                          else if (imc < 30) classificacao = "Sobrepeso"
                            else classificacao = "Obesidade"
                              document.getElementById('resultado').innerHTML = `${nome} - IMC: ${imc.toFixed(2)} - ${classificacao}`
                                pacientes.push({ nome, peso, altura, imc: imc.toFixed(2), classificacao })
                                  document.getElementById('formPaciente').reset()
                                    renderizar()
                                    })
                                    function excluir(i) { pacientes.splice(i, 1); renderizar() }
                                    function renderizar() {
                                      document.getElementById('contador').textContent = `Pacientes cadastrados: ${pacientes.length}`
                                        let lista = document.getElementById('listaPacientes'); lista.innerHTML = ""
                                          pacientes.forEach((p, i) => {
                                              let li = document.createElement('li'); li.className = "item-tarefa"
                                                  li.innerHTML = `<div><div class="titulo-tarefa">${p.nome}</div><div class="desc-tarefa">Peso: ${p.peso}kg | Altura: ${p.altura}m</div><div class="prioridade-texto">IMC: ${p.imc} - ${p.classificacao}</div></div><div class="botoes-tarefa"><button class="btn-excluir" onclick="excluir(${i})">🗑️</button></div>`
                                                      lista.appendChild(li)
                                                        })
                                                        }