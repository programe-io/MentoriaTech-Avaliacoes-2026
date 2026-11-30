document.getElementById('data').valueAsDate = new Date();

const form = document.getElementById('imcForm');
const tabela = document.getElementById('tabelaHistorico');
const mensagemVazia = document.getElementById('mensagemVazia');

let registros = JSON.parse(localStorage.getItem('registrosIMC')) || [];

function classificarIMC(imc) {
    if (imc < 18.5) return { texto: 'Abaixo do peso', classe: 'abaixo' };
    if (imc < 25) return { texto: 'Peso normal', classe: 'normal' };
    if (imc < 30) return { texto: 'Sobrepeso', classe: 'sobrepeso' };
    return { texto: 'Obesidade', classe: 'obesidade' };
}

function formatarData(dataISO) {
    const [ano, mes, dia] = dataISO.split('-');
    return `${dia}/${mes}/${ano}`;
}

function atualizarTabela() {
    tabela.innerHTML = '';

    if (registros.length === 0) {
        mensagemVazia.style.display = 'block';
        return;
    }

    mensagemVazia.style.display = 'none';

    const registrosOrdenados = [...registros].sort((a, b) => new Date(b.data) - new Date(a.data));

    registrosOrdenados.forEach((reg) => {
        const classificacao = classificarIMC(reg.imc);
        const tr = document.createElement('tr');

        tr.innerHTML = `
            <td>${formatarData(reg.data)}</td>
            <td>${reg.nome}</td>
            <td>${reg.peso.toFixed(1)} kg</td>
            <td>${reg.altura.toFixed(2)} m</td>
            <td><strong>${reg.imc.toFixed(2)}</strong></td>
            <td><span class="badge ${classificacao.classe}">${classificacao.texto}</span></td>
            <td><button class="btn-delete" onclick="removerRegistro(${reg.id})">Excluir</button></td>
        `;
        tabela.appendChild(tr);
    });
}

form.addEventListener('submit', function(e) {
    e.preventDefault();

    const nome = document.getElementById('nome').value.trim();
    const peso = parseFloat(document.getElementById('peso').value);
    const altura = parseFloat(document.getElementById('altura').value);
    const data = document.getElementById('data').value;

    const imc = peso / (altura * altura);

    const novoRegistro = {
        id: Date.now(),
        nome,
        peso,
        altura,
        data,
        imc
    };

    registros.push(novoRegistro);
    localStorage.setItem('registrosIMC', JSON.stringify(registros));

    atualizarTabela();
    form.reset();
    document.getElementById('data').valueAsDate = new Date();
});

function removerRegistro(id) {
    registros = registros.filter(reg => reg.id !== id);
    localStorage.setItem('registrosIMC', JSON.stringify(registros));
    atualizarTabela();
}

atualizarTabela();
