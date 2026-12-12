document.addEventListener('DOMContentLoaded', () => {
    const abaNovo = document.getElementById('aba-novo');
    const abaExistente = document.getElementById('aba-existente');
    const blocoNovo = document.getElementById('bloco-novo');
    const blocoExistente = document.getElementById('bloco-existente');
    const selecionarPaciente = document.getElementById('selecionar-paciente');

    const form = document.getElementById('form-avaliacao');
    const inputNome = document.getElementById('nome');
    const inputIdade = document.getElementById('idade');
    const inputAltura = document.getElementById('altura');
    const inputPeso = document.getElementById('peso');

    const pesquisa = document.getElementById('pesquisa');
    const listaEl = document.getElementById('lista-pacientes');
    const semDados = document.getElementById('sem-dados');
    const btnModoVisao = document.getElementById('btn-modo-visao');

    const resPacientes = document.getElementById('res-pacientes');
    const resBaixo = document.getElementById('res-baixo');
    const resNormal = document.getElementById('res-normal');
    const resAlto = document.getElementById('res-alto');

    let modoExistente = false;
    let modoCompacto = false;
    let pacientes = JSON.parse(localStorage.getItem('cuidado_imc_dados')) || [];

    function salvar() {
        localStorage.setItem('cuidado_imc_dados', JSON.stringify(pacientes));
    }

    function calcularIMC(peso, altura) {
        const alturaM = altura > 3 ? altura / 100 : altura;
        const imc = peso / (alturaM * alturaM);
        let status = '';
        let classe = '';
        let dica = '';

        if (imc < 18.5) {
            status = 'Abaixo do peso';
            classe = 'baixo';
            dica = 'Avaliar ganho gradual de peso com orientação.';
        } else if (imc < 25) {
            status = 'Peso adequado';
            classe = 'normal';
            dica = 'Manter hábitos equilibrados e atividade física.';
        } else if (imc < 30) {
            status = 'Sobrepeso';
            classe = 'sobrepeso';
            dica = 'Atenção aos hábitos alimentares e rotina.';
        } else {
            status = 'Obesidade';
            classe = 'obesidade';
            dica = 'Recomenda-se acompanhamento multiprofissional.';
        }

        return {
            imc: imc.toFixed(1),
            peso: peso.toFixed(1),
            altura: alturaM.toFixed(2),
            status,
            classe,
            dica
        };
    }

    function atualizarSelectPacientes() {
        selecionarPaciente.innerHTML = '';
        if (pacientes.length === 0) {
            const opt = document.createElement('option');
            opt.value = '';
            opt.textContent = 'Nenhum paciente cadastrado';
            selecionarPaciente.appendChild(opt);
            return;
        }

        pacientes.forEach(p => {
            const opt = document.createElement('option');
            opt.value = p.id;
            opt.textContent = `${p.nome} (${p.idade} anos)`;
            selecionarPaciente.appendChild(opt);
        });

        preencherDadosPacienteSelecionado();
    }

    function preencherDadosPacienteSelecionado() {
        if (!modoExistente) return;
        const id = Number(selecionarPaciente.value);
        const p = pacientes.find(item => item.id === id);
        if (p) {
            inputIdade.value = p.idade;
            inputAltura.value = p.altura;
        }
    }

    abaNovo.addEventListener('click', () => {
        modoExistente = false;
        abaNovo.classList.add('ativa');
        abaExistente.classList.remove('ativa');
        blocoNovo.classList.remove('escondido');
        blocoExistente.classList.add('escondido');
        inputIdade.value = '';
        inputAltura.value = '';
    });

    abaExistente.addEventListener('click', () => {
        modoExistente = true;
        abaExistente.classList.add('ativa');
        abaNovo.classList.remove('ativa');
        blocoExistente.classList.remove('escondido');
        blocoNovo.classList.add('escondido');
        atualizarSelectPacientes();
    });

    selecionarPaciente.addEventListener('change', preencherDadosPacienteSelecionado);

    btnModoVisao.addEventListener('click', () => {
        modoCompacto = !modoCompacto;
        btnModoVisao.textContent = modoCompacto ? 'Mostrar Detalhes' : 'Modo Compacto';
        renderizar();
    });

    function atualizarResumo() {
        resPacientes.textContent = pacientes.length;
        let baixo = 0, normal = 0, alto = 0;

        pacientes.forEach(p => {
            const ultimo = p.historico[p.historico.length - 1];
            if (!ultimo) return;
            if (ultimo.classe === 'baixo') baixo++;
            else if (ultimo.classe === 'normal') normal++;
            else alto++;
        });

        resBaixo.textContent = baixo;
        resNormal.textContent = normal;
        resAlto.textContent = alto;
    }

    function renderizar() {
        const termo = pesquisa.value.toLowerCase().trim();
        const filtrados = pacientes.filter(p => p.nome.toLowerCase().includes(termo));

        listaEl.innerHTML = '';

        if (filtrados.length === 0) {
            semDados.style.display = 'block';
        } else {
            semDados.style.display = 'none';

            filtrados.forEach(p => {
                const atual = p.historico[p.historico.length - 1];
                const div = document.createElement('div');
                div.className = 'item-paciente';

                const historicoHtml = p.historico
                    .map(h => `<span class="hist-pill">${h.data}: ${h.peso} kg (IMC ${h.imc})</span>`)
                    .join('');

                div.innerHTML = `
                    <div class="item-topo">
                        <div>
                            <span class="item-nome">${p.nome}</span>
                            <p class="item-sub">${p.idade} anos • ${atual.peso} kg • ${atual.altura} m</p>
                        </div>
                        <div class="item-acoes">
                            <span class="badge-imc st-${atual.classe}">IMC ${atual.imc} • ${atual.status}</span>
                            <button type="button" class="btn-excluir" data-id="${p.id}">Apagar</button>
                        </div>
                    </div>

                    <div class="item-detalhes ${modoCompacto ? 'oculto' : ''}">
                        <p class="info-linha">${atual.dica}</p>
                        <div class="historico-lista">${historicoHtml}</div>
                    </div>
                `;

                listaEl.appendChild(div);
            });
        }

        atualizarResumo();
        atualizarSelectPacientes();
    }

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const idade = parseInt(inputIdade.value, 10);
        const pesoNum = parseFloat(inputPeso.value.replace(',', '.'));
        const alturaNum = parseFloat(inputAltura.value.replace(',', '.'));

        if (isNaN(idade) || isNaN(pesoNum) || isNaN(alturaNum) || pesoNum <= 0 || alturaNum <= 0) {
            alert('Preencha idade, peso e altura com valores válidos.');
            return;
        }

        const calc = calcularIMC(pesoNum, alturaNum);
        const dataHoje = new Date().toLocaleDateString('pt-BR');
        const novaMedicao = {
            data: dataHoje,
            peso: calc.peso,
            altura: calc.altura,
            imc: calc.imc,
            status: calc.status,
            classe: calc.classe,
            dica: calc.dica
        };

        if (modoExistente) {
            const id = Number(selecionarPaciente.value);
            const paciente = pacientes.find(item => item.id === id);
            if (!paciente) {
                alert('Selecione um paciente válido.');
                return;
            }
            paciente.idade = idade;
            paciente.altura = calc.altura;
            paciente.historico.push(novaMedicao);
        } else {
            const nome = inputNome.value.trim();
            if (!nome) {
                alert('Digite o nome do paciente.');
                return;
            }
            pacientes.unshift({
                id: Date.now(),
                nome,
                idade,
                altura: calc.altura,
                historico: [novaMedicao]
            });
        }

        salvar();
        renderizar();
        form.reset();
        if (modoExistente) preencherDadosPacienteSelecionado();
    });

    listaEl.addEventListener('click', (e) => {
        if (e.target.classList.contains('btn-excluir')) {
            const id = Number(e.target.dataset.id);
            pacientes = pacientes.filter(p => p.id !== id);
            salvar();
            renderizar();
        }
    });

    pesquisa.addEventListener('input', renderizar);

    renderizar();
});