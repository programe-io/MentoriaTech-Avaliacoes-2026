document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('form-ficha');
    const inputNome = document.getElementById('nome');
    const inputIdade = document.getElementById('idade');
    const inputPeso = document.getElementById('peso');
    const inputAltura = document.getElementById('altura');

    const filtroBusca = document.getElementById('filtro-busca');
    const chipsContainer = document.getElementById('chips-filtro');
    const listaFichas = document.getElementById('lista-fichas');
    const vazioBox = document.getElementById('vazio-box');

    const totalFichasEl = document.getElementById('total-fichas');
    const mediaGeralEl = document.getElementById('media-geral');

    let filtroAtivo = 'todos';
    let fichas = JSON.parse(localStorage.getItem('equilibrio_imc_fichas')) || [];

    const coresCategoria = {
        baixo: '#0284c7',
        normal: '#16a34a',
        sobrepeso: '#d97706',
        obesidade: '#dc2626'
    };

    function salvar() {
        localStorage.setItem('equilibrio_imc_fichas', JSON.stringify(fichas));
    }

    function calcularIMC(peso, altura) {
        const alturaM = altura > 3 ? altura / 100 : altura;
        const imc = peso / (alturaM * alturaM);
        const pesoIdealMedio = (21.7 * alturaM * alturaM).toFixed(1);

        let rotulo = '';
        let categoria = '';

        if (imc < 18.5) {
            rotulo = 'Abaixo do peso';
            categoria = 'baixo';
        } else if (imc < 25) {
            rotulo = 'Peso normal';
            categoria = 'normal';
        } else if (imc < 30) {
            rotulo = 'Sobrepeso';
            categoria = 'sobrepeso';
        } else {
            rotulo = 'Obesidade';
            categoria = 'obesidade';
        }

        return {
            imc: imc.toFixed(1),
            imcNum: imc,
            peso: peso.toFixed(1),
            altura: alturaM.toFixed(2),
            rotulo,
            categoria,
            metaPadrao: pesoIdealMedio
        };
    }

    function textoDiferencaMeta(pesoAtual, metaKg) {
        const meta = parseFloat(metaKg);
        if (isNaN(meta) || meta <= 0) return 'Informe uma meta válida';
        const diff = (pesoAtual - meta).toFixed(1);
        if (Math.abs(diff) < 0.1) return 'Na meta exata!';
        if (diff > 0) return `Faltam ${diff} kg para a meta`;
        return `Faltam ${Math.abs(diff)} kg para a meta`;
    }

    function atualizarCabecalho() {
        totalFichasEl.textContent = fichas.length;
        if (fichas.length === 0) {
            mediaGeralEl.textContent = '0.0';
            return;
        }
        const soma = fichas.reduce((acc, f) => acc + f.imcNum, 0);
        mediaGeralEl.textContent = (soma / fichas.length).toFixed(1);
    }

    function renderizar() {
        const termo = filtroBusca.value.toLowerCase().trim();

        const filtradas = fichas.filter(f => {
            const matchNome = f.nome.toLowerCase().includes(termo);
            const matchCat = filtroAtivo === 'todos' || f.categoria === filtroAtivo;
            return matchNome && matchCat;
        });

        listaFichas.innerHTML = '';

        if (filtradas.length === 0) {
            vazioBox.style.display = 'block';
        } else {
            vazioBox.style.display = 'none';

            filtradas.forEach(f => {
                const artigo = document.createElement('article');
                artigo.className = 'ficha';
                artigo.style.borderLeftColor = coresCategoria[f.categoria];

                const pesoAtualNum = parseFloat(f.peso);

                artigo.innerHTML = `
                    <div class="ficha-info">
                        <h3>${f.nome}</h3>
                        <p class="ficha-meta">${f.idade} anos • ${f.peso} kg • ${f.altura} m</p>
                    </div>

                    <div class="ficha-imc">
                        <span class="imc-valor" style="color: ${coresCategoria[f.categoria]}">${f.imc}</span>
                        <span class="selo selo-${f.categoria}">${f.rotulo}</span>
                    </div>

                    <div class="ficha-simulador">
                        <div class="simulador-topo">
                            <span>Meta (kg):</span>
                            <input type="number" step="0.1" class="input-meta" data-id="${f.id}" value="${f.metaKg}">
                        </div>
                        <span class="simulador-resultado" id="meta-texto-${f.id}">
                            ${textoDiferencaMeta(pesoAtualNum, f.metaKg)}
                        </span>
                    </div>

                    <button type="button" class="btn-apagar" data-id="${f.id}">Apagar</button>
                `;

                listaFichas.appendChild(artigo);
            });
        }

        atualizarCabecalho();
    }

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const nome = inputNome.value.trim();
        const idade = parseInt(inputIdade.value, 10);
        const peso = parseFloat(inputPeso.value.replace(',', '.'));
        const altura = parseFloat(inputAltura.value.replace(',', '.'));

        if (!nome || isNaN(idade) || isNaN(peso) || isNaN(altura) || peso <= 0 || altura <= 0) {
            alert('Preencha todos os campos com valores válidos.');
            return;
        }

        const dados = calcularIMC(peso, altura);
        const novaFicha = {
            id: Date.now(),
            nome,
            idade,
            ...dados,
            metaKg: dados.metaPadrao
        };

        fichas.unshift(novaFicha);
        salvar();
        renderizar();
        form.reset();
        inputNome.focus();
    });

    // Apagar ficha ou alterar meta individual
    listaFichas.addEventListener('click', (e) => {
        if (e.target.classList.contains('btn-apagar')) {
            const id = Number(e.target.dataset.id);
            fichas = fichas.filter(f => f.id !== id);
            salvar();
            renderizar();
        }
    });

    listaFichas.addEventListener('input', (e) => {
        if (e.target.classList.contains('input-meta')) {
            const id = Number(e.target.dataset.id);
            const novaMeta = e.target.value;
            const ficha = fichas.find(f => f.id === id);
            if (ficha) {
                ficha.metaKg = novaMeta;
                salvar();
                const textoEl = document.getElementById(`meta-texto-${id}`);
                if (textoEl) {
                    textoEl.textContent = textoDiferencaMeta(parseFloat(ficha.peso), novaMeta);
                }
            }
        }
    });

    // Filtro por chips
    chipsContainer.addEventListener('click', (e) => {
        if (e.target.classList.contains('chip')) {
            chipsContainer.querySelectorAll('.chip').forEach(c => c.classList.remove('ativo'));
            e.target.classList.add('ativo');
            filtroAtivo = e.target.dataset.filtro;
            renderizar();
        }
    });

    filtroBusca.addEventListener('input', renderizar);

    renderizar();
});
