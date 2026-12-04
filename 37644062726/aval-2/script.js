let tarefas = []
let filtroAtual = 'todas'
document.getElementById('formTarefa').addEventListener('submit', function(e) {
  e.preventDefault()
    let titulo = document.getElementById('titulo').value.trim()
      let descricao = document.getElementById('descricao').value.trim()
        let prioridade = Number(document.getElementById('prioridade').value)
          let msg = document.getElementById('mensagem-erro')
            if (titulo.length < 5) { msg.textContent = "❌ Erro: O título precisa ter no mínimo 5 caracteres!"; return }
              if (prioridade < 1 || prioridade > 3) { msg.textContent = "❌ Erro: Prioridade deve ser 1, 2 ou 3!"; return }
                msg.textContent = ""
                  tarefas.push({ codigo: Date.now(), titulo, descricao, prioridade, concluida: false })
                    document.getElementById('formTarefa').reset()
                      renderizar()
                      })
                      function marcarConcluida(c) { let t = tarefas.find(x => x.codigo === c); if (t) t.concluida = !t.concluida; renderizar() }
                      function alterarPrioridade(c) { let t = tarefas.find(x => x.codigo === c); if (t) { let n = Number(prompt("Nova prioridade (1-Alta, 2-Média, 3-Baixa):", t.prioridade)); if (n >= 1 && n <= 3) t.prioridade = n; else alert("Prioridade inválida!"); } renderizar() }
                      function excluir(c) { tarefas = tarefas.filter(x => x.codigo !== c); renderizar() }
                      function filtrar(tipo) { filtroAtual = tipo; document.querySelectorAll('.btn-filtro').forEach(b => b.classList.remove('ativo')); event.target.classList.add('ativo'); renderizar() }
                      function renderizar() {
                        let lista = document.getElementById('listaTarefas'); lista.innerHTML = ""
                          let f = tarefas.filter(t => { if (filtroAtual === 'pendentes') return !t.concluida; if (filtroAtual === 'concluidas') return t.concluida; return true })
                            document.getElementById('vazio').style.display = f.length === 0 ? 'block' : 'none'
                              document.getElementById('contador').textContent = `Total: ${tarefas.length} | Pendentes: ${tarefas.filter(t => !t.concluida).length} | Concluídas: ${tarefas.filter(t => t.concluida).length}`
                                f.forEach(t => { let li = document.createElement('li'); li.className = `item-tarefa prioridade-${t.prioridade} ${t.concluida ? 'concluida' : ''}`; li.innerHTML = `<div><div class="titulo-tarefa">${t.titulo}</div><div class="desc-tarefa">${t.descricao || 'Sem descrição'}</div><div class="prioridade-texto">Prioridade: ${t.prioridade} | ${t.concluida ? 'CONCLUÍDA ✅' : 'PENDENTE ⏳'}</div></div><div class="botoes-tarefa"><button class="btn-concluir" onclick="marcarConcluida(${t.codigo})">✔️</button><button class="btn-prioridade" onclick="alterarPrioridade(${t.codigo})">Prioridade</button><button class="btn-excluir" onclick="excluir(${t.codigo})">🗑️</button></div>`; lista.appendChild(li) })
                                }
                                renderizar()