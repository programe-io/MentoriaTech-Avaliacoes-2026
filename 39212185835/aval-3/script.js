document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('imc-form');
    const inputNome = document.getElementById('paciente-nome');
    const inputIdade = document.getElementById('paciente-idade');
    const inputPeso = document.getElementById('paciente-peso');
    const inputAltura = document.getElementById('paciente-altura');

    const previewValor = document.getElementById('preview-valor');
    const previewStatus = document.getElementById('preview-status');

    const countTotal = document.getElementById('count-total');
    const countIdeal = document.getElementById('count-ideal');
    const countAlerta = document.getElementById('count-alerta');

    const campoPesquisa = document.getElementById('campo-pesquisa');
    const ordenarPor = document.getElementById('ordenar-por');
    const cardsContainer = document.getElementById('cards-container');
    const emptyMsg = document.getElementById('empty-msg');

    // Carrega registros salvos
    let registros = JSON.parse(localStorage.getItem('vitatrack_registros')) || [];

    function salvarDados() {
        localStorage.setItem('vitatrack_registros', JSON.stringify(registros));
    }

    // Função central de cálculo
    function avaliarIMC(peso, altura, idade) {
        const alturaMetros = altura > 3 ? altura / 100 : altura;
        const imc = peso / (alturaMetros * alturaMetros);

        let status = '';
        let tipo = '';
        let cor = '';
        let orientacao = '';

        // Porcentagem para a barra visual (escala de 10 a 45 de IMC)
        let percentual = ((imc - 10) / 35) * 100;
        percentual = Math.max(8, Math.min(100, percentual));

        if (imc < 18.5) {
            status = 'Abaixo do peso';
            tipo = 'baixo';
            cor = 'var(--color-baixo)';
            const pesoAlvo = (18.5 * alturaMetros * alturaMetros).toFixed(1);
            orientacao = `Peso mínimo sugerido: ${pesoAlvo} kg.`;
        } else if (imc < 25) {
            status = 'Peso ideal';
            tipo = 'normal';
            cor = 'var(--color-normal)';
            orientacao = 'Excelente! Dentro da faixa saudável.';
        } else if (imc < 30) {
            status = 'Sobrepeso';
            tipo = 'sobrepeso';
            cor = 'var(--color-sobrepeso)';
            const pesoAlvo = (24.9 * alturaMetros * alturaMetros).toFixed(1);
            orientacao = `Peso máximo sugerido: ${pesoAlvo} kg.`;
        } else {
            status = 'Obesidade';
            tipo = 'obesidade';
            cor = 'var(--color-obesidade)';
            const pesoAlvo = (24.9 * alturaMetros * alturaMetros).toFixed(1);
            orientacao = `Recomendado acompanhamento clínico (Meta: ${pesoAlvo} kg).`;
        }

        if (idade < 18) {
            orientacao += ' [Paciente menor de 18 anos]';
        } else if (idade >= 60) {
            orientacao += ' [Referência geriátrica: 22 a 27]';
        }

        return {
            imc: imc.toFixed(1),
            imcNum: imc,
            alturaFormatada: alturaMetros.toFixed(2),
            pesoFormatado: peso.toFixed(1),
            status,
            tipo,
            cor,
            percentual,
            orientacao
        };
    }

    // Atualiza a prévia em tempo real enquanto digita
    function atualizarPreview() {
        const peso = parseFloat(inputPeso.value.replace(',', '.'));
        const altura = parseFloat(inputAltura.value.replace(',', '.'));
        const idade = parseInt(inputIdade.value) || 25;

        if (peso > 0 && altura > 0) {
            const resultado = avaliarIMC(peso, altura, idade);
            previewValor.textContent = resultado.imc;
            previewStatus.textContent = resultado.status;
            previewStatus.className = `tag tag-${resultado.tipo}`;
        } else {
            previewValor.textContent = '--';
            previewStatus.textContent = 'Aguardando dados';
            previewStatus.className = 'tag tag-neutro';
        }
    }

    inputPeso.addEventListener('input', atualizarPreview);
    inputAltura.addEventListener('input', atualizarPreview);
    inputIdade.addEventListener('input', atualizarPreview);

    // Atualiza contadores laterais
    function atualizarContadores() {
        countTotal.textContent = registros.length;
        countIdeal.textContent = registros.filter(r => r.tipo === 'normal').length;
        countAlerta.textContent = registros.filter(r => r.tipo !== 'normal').length;
    }

    // Renderiza os cards na tela
    function renderizarCards() {
        const termo = campoPesquisa.value.toLowerCase().trim();
        const ordem = ordenarPor.value;

        let listaFiltrada = registros.filter(item => 
            item.nome.toLowerCase().includes(termo)
        );

        // Ordenação
        if (ordem === 'maior-imc') {
            listaFiltrada.sort((a, b) => b.imcNum - a.imcNum);
        } else if (ordem === 'menor-imc') {
            listaFiltrada.sort((a, b) => a.imcNum - b.imcNum);
        } else if (ordem === 'alfabetica') {
            listaFiltrada.sort((a, b) => a.nome.localeCompare(b.nome));
        }

        cardsContainer.innerHTML = '';

        if (listaFiltrada.length === 0) {
            emptyMsg.style.display = 'block';
        } else {
            emptyMsg.style.display = 'none';

            listaFiltrada.forEach(item => {
                const card = document.createElement('div');
                card.className = 'patient-card';

                card.innerHTML = `
                    <div>
                        <div class="card-header">
                            <div>
                                <h3>${item.nome}</h3>
                                <span class="card-age">${item.idade} anos • Registrado em ${item.data}</span>
                            </div>
                            <button type="button" class="btn-remove" data-id="${item.id}" title="Apagar paciente">✕</button>
                        </div>

                        <div class="card-metrics">
                            <div>Peso<strong>${item.peso} kg</strong></div>
                            <div>Altura<strong>${item.altura} m</strong></div>
                        </div>

                        <div class="imc-display">
                            <span class="imc-number" style="color: ${item.cor}">${item.imc}</span>
                            <span class="tag tag-${item.tipo}">${item.status}</span>
                        </div>

                        <div class="progress-track">
                            <div class="progress-fill" style="width: ${item.percentual}%; background: ${item.cor};"></div>
                        </div>
                    </div>

                    <p class="card-note">${item.orientacao}</p>
                `;

                cardsContainer.appendChild(card);
            });
        }

        atualizarContadores();
    }

    // Cadastro de novo paciente
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const nome = inputNome.value.trim();
        const idade = parseInt(inputIdade.value);
        const peso = parseFloat(inputPeso.value.replace(',', '.'));
        const altura = parseFloat(inputAltura.value.replace(',', '.'));

        if (isNaN(peso) || isNaN(altura) || peso <= 0 || altura <= 0) {
            alert('Por favor, informe peso e altura válidos.');
            return;
        }

        const analise = avaliarIMC(peso, altura, idade);
        const hoje = new Date().toLocaleDateString('pt-BR');

        const novoRegistro = {
            id: Date.now(),
            nome,
            idade,
            data: hoje,
            peso: analise.pesoFormatado,
            altura: analise.alturaFormatada,
            imc: analise.imc,
            imcNum: analise.imcNum,
            status: analise.status,
            tipo: analise.tipo,
            cor: analise.cor,
            percentual: analise.percentual,
            orientacao: analise.orientacao
        };

        registros.unshift(novoRegistro);
        salvarDados();
        renderizarCards();

        form.reset();
        atualizarPreview();
    });

    // Botão Apagar em cada card
    cardsContainer.addEventListener('click', (e) => {
        if (e.target.classList.contains('btn-remove')) {
            const id = Number(e.target.getAttribute('data-id'));
            registros = registros.filter(item => item.id !== id);
            salvarDados();
            renderizarCards();
        }
    });

    // Eventos de pesquisa e ordenação
    campoPesquisa.addEventListener('input', renderizarCards);
    ordenarPor.addEventListener('change', renderizarCards);

    // Inicializa a tela
    renderizarCards();
});
