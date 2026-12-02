const form = document.getElementById('imcForm');
let historico = JSON.parse(localStorage.getItem('historicoIMC')) || [];

renderizarTabela();

form.addEventListener('submit', function(e) {
    e.preventDefault();

    const nome = document.getElementById('nome').value.trim();
    const peso = parseFloat(document.getElementById('peso').value);
    const altura = parseFloat(document.getElementById('altura').value);

    const imc = peso / (altura * altura);
    const diagnostico = obterDiagnostico(imc);

    const pesoMin = (18.5 * (altura * altura)).toFixed(1);
    const pesoMax = (24.9 * (altura * altura)).toFixed(1);

    document.getElementById('emptyState').style.display = 'none';
    const resultContent = document.getElementById('resultContent');
    resultContent.style.display = 'block';

    document.getElementById('resNome').textContent = nome;
    
    const elImc = document.getElementById('resImc');
    elImc.textContent = imc.toFixed(2);
    elImc.className = `imc-value ${diagnostico.corTexto}`;

    const elBadge = document.getElementById('resBadge');
    elBadge.textContent = diagnostico.titulo;
    elBadge.className = `badge ${diagnostico.corBadge}`;

    const elInfo = document.getElementById('resInfo');
    elInfo.textContent = diagnostico.descricao;
    elInfo.className = `info-text ${diagnostico.corBorda}`;

    document.getElementById('resIdeal').innerHTML = 
        `Faixa de peso saudável estimada para ${altura.toFixed(2)}m: <strong>${pesoMin} kg a ${pesoMax} kg</strong>.`;

    const registro = {
        nome,
        peso: peso.toFixed(1),
        altura: altura.toFixed(2),
        imc: imc.toFixed(2),
        titulo: diagnostico.titulo,
        corBadge: diagnostico.corBadge
    };

    historico.unshift(registro);
    localStorage.setItem('historicoIMC', JSON.stringify(historico));
    renderizarTabela();

    form.reset();
    document.getElementById('nome').focus();
});

function obterDiagnostico(imc) {
    if (imc < 18.5) {
        return {
            titulo: "Abaixo do peso",
            descricao: "O índice indica reserva energética reduzida. Recomenda-se avaliação nutricional para investigar causas e promover ganho de massa saudável.",
            corTexto: "status-baixo",
            corBadge: "bg-baixo",
            corBorda: "border-baixo"
        };
    } else if (imc < 25.0) {
        return {
            titulo: "Peso normal",
            descricao: "O paciente encontra-se na faixa considerada saudável pela Organização Mundial da Saúde, associada a menores riscos metabólicos.",
            corTexto: "status-normal",
            corBadge: "bg-normal",
            corBorda: "border-normal"
        };
    } else if (imc < 30.0) {
        return {
            titulo: "Sobrepeso",
            descricao: "Sinal de alerta para acúmulo excessivo de peso. Ajustes na rotina alimentar e prática regular de atividade física são recomendados.",
            corTexto: "status-sobrepeso",
            corBadge: "bg-sobrepeso",
            corBorda: "border-sobrepeso"
        };
    } else if (imc < 35.0) {
        return {
            titulo: "Obesidade Grau I",
            descricao: "Indica risco moderado para doenças associadas como hipertensão e diabetes. Recomenda-se acompanhamento médico e nutricional.",
            corTexto: "status-obesidade",
            corBadge: "bg-obesidade",
            corBorda: "border-obesidade"
        };
    } else if (imc < 40.0) {
        return {
            titulo: "Obesidade Grau II",
            descricao: "Risco elevado para a saúde cardiovascular e metabólica. Necessita de intervenção clínica estruturada.",
            corTexto: "status-obesidade",
            corBadge: "bg-obesidade",
            corBorda: "border-obesidade"
        };
    } else {
        return {
            titulo: "Obesidade Grau III",
            descricao: "Risco muito elevado para complicações graves de saúde. É fundamental buscar suporte médico especializado.",
            corTexto: "status-obesidade",
            corBadge: "bg-obesidade",
            corBorda: "border-obesidade"
        };
    }
}

function renderizarTabela() {
    const tbody = document.getElementById('tabelaHistorico');
    tbody.innerHTML = '';

    if (historico.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" style="text-align:center; color: var(--muted);">Nenhum paciente registrado ainda.</td></tr>';
        return;
    }

    historico.forEach(item => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td><strong>${item.nome}</strong></td>
            <td>${item.peso} kg</td>
            <td>${item.altura} m</td>
            <td><strong>${item.imc}</strong></td>
            <td><span class="badge ${item.corBadge}">${item.titulo}</span></td>
        `;
        tbody.appendChild(tr);
    });
}

function limparHistorico() {
    if (confirm("Deseja apagar todo o histórico de pacientes?")) {
        historico = [];
        localStorage.removeItem('historicoIMC');
        renderizarTabela();
    }
}
