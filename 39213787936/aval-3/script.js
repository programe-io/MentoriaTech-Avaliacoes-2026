document.addEventListener('DOMContentLoaded', () => {
    // Elementos do DOM
    const form = document.getElementById('form-paciente');
    const formTitulo = document.getElementById('form-titulo');
    const inputId = document.getElementById('paciente-id');
    const inputNome = document.getElementById('nome');
    const inputIdade = document.getElementById('idade');
    const inputSexo = document.getElementById('sexo');
    const inputPeso = document.getElementById('peso');
    const inputAltura = document.getElementById('altura');
    
    const btnSalvar = document.getElementById('btn-salvar');
    const btnCancelar = document.getElementById('btn-cancelar');
    const btnLimparTudo = document.getElementById('btn-limpar-tudo');
    const btnExportar = document.getElementById('btn-exportar');
    
    const buscaNome = document.getElementById('busca-nome');
    const filtroStatus = document.getElementById('filtro-status');
    const tabelaCorpo = document.getElementById('tabela-corpo');
    const estadoVazio = document.getElementById('estado-vazio');

    // Elementos de Estatísticas
    const statTotal = document.getElementById('stat-total');
    const statMedia = document.getElementById('stat-media');
    const statNormal = document.getElementById('stat-normal');
    const statRisco = document.getElementById('stat-risco');

    // Carregar dados salvos
    let pacientes = JSON.parse(localStorage.getItem('medimc_pacientes')) || [];

    // Salvar no LocalStorage
    function salvarLocal() {
        localStorage.setItem('medimc_pacientes', JSON.stringify(pacientes));
    }

    // Cálculo e Análise do IMC
    function calcularDadosIMC(peso, altura, idade) {
        const imc = peso / (altura * altura);
        let classificacao = '';
        let categoria = '';
        let meta = '';

        const pesoMin = 18.5 * (altura * altura);
        const pesoMax = 24.9 * (altura * altura);

        if (imc < 18.5) {
            classificacao = 'Abaixo do peso';
            categoria = 'baixo';
            meta = `Ganhar ${(pesoMin - peso).toFixed(1)} kg`;
        } else if (imc < 25) {
            classificacao = 'Peso normal';
            categoria = 'normal';
            meta = 'Peso ideal atingido';
        } else if (imc < 30) {
            classificacao = 'Sobrepeso';
            categoria = 'sobrepeso';
            meta = `Perder ${(peso - pesoMax).toFixed(1)} kg`;
        } else {
            classificacao = 'Obesidade';
            categoria = 'obesidade';
            meta = `Perder ${(peso - pesoMax).toFixed(1)} kg`;
        }

        if (idade < 18) {
            meta += ' • Pediátrico';
        } else if (idade >= 60) {
            meta += ' • Idoso';
        }

        return {
            imc: imc.toFixed(2),
            classificacao,
            categoria,
            meta
        };
    }

    // Atualizar Cards do Topo
    function atualizarEstatisticas() {
        const total = pacientes.length;
        statTotal.textContent = total;

        if (total === 0) {
            statMedia.textContent = '0.0';
            statNormal.textContent = '0';
            statRisco.textContent = '0';
            return;
        }

        const somaImc = pacientes.reduce((acc, p) => acc + parseFloat(p.imc), 0);
        statMedia.textContent = (somaImc / total).toFixed(1);

        const normais = pacientes.filter(p => p.categoria === 'normal').length;
        const riscos = pacientes.filter(p => p.categoria !== 'normal').length;

        statNormal.textContent = normais;
        statRisco.textContent = riscos;
    }

    // Renderizar Tabela com Busca e Filtro
    function renderizarTabela() {
        const termoBusca = buscaNome.value.toLowerCase().trim();
        const statusSelecionado = filtroStatus.value;

        const filtrados = pacientes.filter(p => {
            const bateNome = p.nome.toLowerCase().includes(termoBusca);
            const bateStatus = statusSelecionado === 'todos' || p.categoria === statusSelecionado;
            return bateNome && bateStatus;
        });

        tabelaCorpo.innerHTML = '';

        if (filtrados.length === 0) {
            estadoVazio.style.display = 'block';
        } else {
            estadoVazio.style.display = 'none';

            filtrados.forEach(p => {
                const tr = document.createElement('tr');
                tr.innerHTML = `
                    <td>
                        <span class="paciente-nome">${p.nome}</span>
                        <span class="paciente-sub">${p.idade} anos • Sexo: ${p.sexo}</span>
                    </td>
                    <td>${p.peso} kg / ${p.altura} m</td>
                    <td><strong>${p.imc}</strong></td>
                    <td><span class="badge badge-${p.categoria}">${p.classificacao}</span></td>
                    <td>${p.meta}</td>
                    <td>
                        <div class="action-btns">
                            <button type="button" class="btn-sm btn-edit" data-id="${p.id}">Editar</button>
                            <button type="button" class="btn-sm btn-delete" data-id="${p.id}">Apagar</button>
                        </div>
                    </td>
                `;
                tabelaCorpo.appendChild(tr);
            });
        }

        atualizarEstatisticas();
    }

    // Adicionar ou Editar Paciente
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const nome = inputNome.value.trim();
        const idade = parseInt(inputIdade.value);
        const sexo = inputSexo.value;
        // Aceita tanto vírgula quanto ponto nos números
        const peso = parseFloat(inputPeso.value.replace(',', '.'));
        const altura = parseFloat(inputAltura.value.replace(',', '.'));

        if (isNaN(peso) || isNaN(altura) || peso <= 0 || altura <= 0) {
            alert('Por favor, insira valores válidos para peso e altura (Ex: 70.5 e 1.75).');
            return;
        }

        // Caso o usuário digite altura em centímetros (ex: 175), converte para metros (1.75)
        const alturaMetros = altura > 3 ? altura / 100 : altura;

        const analise = calcularDadosIMC(peso, alturaMetros, idade);
        const idEdicao = inputId.value;

        if (idEdicao) {
            // Modo Edição
            const index = pacientes.findIndex(p => p.id === Number(idEdicao));
            if (index !== -1) {
                pacientes[index] = {
                    id: Number(idEdicao),
                    nome,
                    idade,
                    sexo,
                    peso: peso.toFixed(1),
                    altura: alturaMetros.toFixed(2),
                    ...analise
                };
            }
            cancelarEdicao();
        } else {
            // Modo Novo Cadastro
            const novoPaciente = {
                id: Date.now(),
                nome,
                idade,
                sexo,
                peso: peso.toFixed(1),
                altura: alturaMetros.toFixed(2),
                ...analise
            };
            pacientes.unshift(novoPaciente);
            form.reset();
        }

        salvarLocal();
        renderizarTabela();
    });

    // Eventos dos botões Editar e Apagar na tabela (Delegação de Eventos)
    tabelaCorpo.addEventListener('click', (e) => {
        const id = Number(e.target.getAttribute('data-id'));
        if (!id) return;

        // Botão Apagar
        if (e.target.classList.contains('btn-delete')) {
            pacientes = pacientes.filter(p => p.id !== id);
            salvarLocal();
            renderizarTabela();
        }

        // Botão Editar
        if (e.target.classList.contains('btn-edit')) {
            const paciente = pacientes.find(p => p.id === id);
            if (paciente) {
                inputId.value = paciente.id;
                inputNome.value = paciente.nome;
                inputIdade.value = paciente.idade;
                inputSexo.value = paciente.sexo;
                inputPeso.value = paciente.peso;
                inputAltura.value = paciente.altura;

                formTitulo.textContent = 'Editar Paciente';
                btnSalvar.textContent = 'Atualizar Dados';
                btnCancelar.classList.remove('hidden');
                inputNome.focus();
            }
        }
    });

    // Cancelar Edição
    function cancelarEdicao() {
        inputId.value = '';
        form.reset();
        formTitulo.textContent = 'Novo Paciente';
        btnSalvar.textContent = 'Salvar Paciente';
        btnCancelar.classList.add('hidden');
    }

    btnCancelar.addEventListener('click', cancelarEdicao);

    // Busca e Filtro em tempo real
    buscaNome.addEventListener('input', renderizarTabela);
    filtroStatus.addEventListener('change', renderizarTabela);

    // Limpar Tudo
    btnLimparTudo.addEventListener('click', () => {
        if (pacientes.length === 0) return;
        if (confirm('Tem certeza que deseja apagar TODOS os pacientes cadastrados?')) {
            pacientes = [];
            salvarLocal();
            renderizarTabela();
        }
    });

    // Exportar para Excel (CSV)
    btnExportar.addEventListener('click', () => {
        if (pacientes.length === 0) {
            alert('Não há pacientes cadastrados para exportar.');
            return;
        }

        let csv = 'Nome;Idade;Sexo;Peso(kg);Altura(m);IMC;Classificacao;Meta\n';
        pacientes.forEach(p => {
            csv += `${p.nome};${p.idade};${p.sexo};${p.peso};${p.altura};${p.imc};${p.classificacao};${p.meta}\n`;
        });

        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = 'relatorio_pacientes_imc.csv';
        link.click();
    });

    // Inicializar tela
    renderizarTabela();
});
