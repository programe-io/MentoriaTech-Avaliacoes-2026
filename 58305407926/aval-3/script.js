document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('anamneseForm');
    const feedback = document.getElementById('mensagemFeedback');

    // 1. CONTROLE DE CAMPOS CONDICIONAIS (Alergias e Medicamentos)
    function configurarCampoCondicional(radioName, inputId) {
        const radios = document.querySelectorAll(`input[name="${radioName}"]`);
        const campoTexto = document.getElementById(inputId);

        radios.forEach(radio => {
            radio.addEventListener('change', (e) => {
                if (e.target.value === 'sim') {
                    campoTexto.classList.remove('hidden');
                    campoTexto.setAttribute('required', 'true');
                    campoTexto.focus();
                } else {
                    campoTexto.classList.add('hidden');
                    campoTexto.removeAttribute('required');
                    campoTexto.value = ''; // Limpa o texto se o usuário mudar para "Não"
                    campoTexto.classList.remove('invalido');
                }
            });
        });
    }

    configurarCampoCondicional('temAlergia', 'qualAlergia');
    configurarCampoCondicional('usaMedicamento', 'qualMedicamento');

    // 2. MÁSCARAS SIMPLES PARA CPF E TELEFONE
    const inputCpf = document.getElementById('cpf');
    inputCpf.addEventListener('input', (e) => {
        let v = e.target.value.replace(/\D/g, '');
        v = v.replace(/(\d{3})(\d)/, '$1.$2');
        v = v.replace(/(\d{3})(\d)/, '$1.$2');
        v = v.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
        e.target.value = v;
    });

    const inputTelefone = document.getElementById('telefone');
    inputTelefone.addEventListener('input', (e) => {
        let v = e.target.value.replace(/\D/g, '');
        v = v.replace(/^(\d{2})(\d)/g, '($1) $2');
        v = v.replace(/(\d)(\d{4})$/, '$1-$2');
        e.target.value = v;
    });

    // 3. VALIDAÇÃO E ENVIO DO FORMULÁRIO
    form.addEventListener('submit', (e) => {
        e.preventDefault(); // Impede o recarregamento da página
        let formularioValido = true;

        // Limpa estados de erro anteriores
        feedback.classList.add('hidden');
        feedback.classList.remove('erro', 'sucesso');
        const camposObrigatorios = form.querySelectorAll('[required]');

        camposObrigatorios.forEach(campo => {
            campo.classList.remove('invalido');
            
            // Verifica checkboxes (Termo) ou campos de texto/data vazios
            if (campo.type === 'checkbox' && !campo.checked) {
                formularioValido = false;
            } else if (campo.value.trim() === '') {
                campo.classList.add('invalido');
                formularioValido = false;
            }
        });

        // Exibe mensagem de erro ou sucesso
        if (!formularioValido) {
            exibirMensagem('Por favor, preencha todos os campos obrigatórios (*) e aceite o termo de consentimento.', 'erro');
            return;
        }

        // Simulação de coleta dos dados (pronto para enviar a um servidor/API)
        const dadosFicha = new FormData(form);
        const objetoDados = Object.fromEntries(dadosFicha.entries());
        console.log('Dados prontos para envio:', objetoDados);

        exibirMensagem('Ficha de Anamnese enviada com sucesso! Obrigado pelas informações.', 'sucesso');
        
        // Opcional: Resetar formulário após 3 segundos
        setTimeout(() => {
            form.reset();
            document.getElementById('qualAlergia').classList.add('hidden');
            document.getElementById('qualMedicamento').classList.add('hidden');
        }, 3000);
    });

    // Função auxiliar para mostrar alertas visuais
    function exibirMensagem(texto, tipo) {
        feedback.textContent = texto;
        feedback.className = `feedback ${tipo}`; // Remove 'hidden' e aplica classe de cor
        feedback.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
});