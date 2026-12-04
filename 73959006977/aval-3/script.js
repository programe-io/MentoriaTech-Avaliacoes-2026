
const form = document.getElementById('imcForm');

form.addEventListener('submit', function(event) {

    event.preventDefault();

    // Receber os dados do paciente
    const nome = document.getElementById('nome').value.trim();

    const peso = Number(
        document.getElementById('peso').value
    );

    const altura = Number(
        document.getElementById('altura').value
    );

    // Verificar os dados
    if (
        !nome ||
        !Number.isFinite(peso) ||
        !Number.isFinite(altura) ||
        peso <= 0 ||
        altura <= 0
    ) {
        alert('Confira os dados informados.');
        return;
    }

    // Calcular o IMC
    const imc = peso / (altura * altura);

    // Mostrar o nome do paciente
    document.getElementById('mensagem').textContent =
        'Paciente: ' + nome;

    // Mostrar o resultado
    document.getElementById('valor').textContent =
        imc.toFixed(2).replace('.', ',');

    // Mostrar os dados utilizados
    document.getElementById('detalhe').textContent =
        'Peso: ' + peso + ' kg | Altura: ' + altura + ' m';

    // Exibir a área de resultado
    document.getElementById('resultado').style.display = 'block';

    // Rolar até o resultado
    document.getElementById('resultado').scrollIntoView({
        behavior: 'smooth',
        block: 'nearest'
    });

});
