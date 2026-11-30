
const form = document.getElementById("formAnamnese");
const nascimento = document.getElementById("nascimento");
const idade = document.getElementById("idade");
const dataAtendimento = document.getElementById("dataAtendimento");

// Definir data atual
dataAtendimento.value = new Date().toISOString().split("T")[0];

// Calcular idade automaticamente
nascimento.addEventListener("change", function() {

    if (!nascimento.value) {
        idade.value = "";
        return;
    }

    const hoje = new Date();
    const dataNasc = new Date(nascimento.value + "T00:00:00");

    if (dataNasc > hoje) {
        alert("A data de nascimento não pode ser futura!");
        nascimento.value = "";
        idade.value = "";
        return;
    }

    let anos = hoje.getFullYear() - dataNasc.getFullYear();

    const mes = hoje.getMonth() - dataNasc.getMonth();

    if (
        mes < 0 ||
        (mes === 0 && hoje.getDate() < dataNasc.getDate())
    ) {
        anos--;
    }

    idade.value = anos;
});

// Salvar ficha
form.addEventListener("submit", function(event) {

    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();

    if (nome.length < 3) {
        alert("Informe o nome completo corretamente.");
        return;
    }

    const dados = {
        nome: nome,
        nascimento: nascimento.value,
        idade: idade.value,
        sexo: document.getElementById("sexo").value,
        telefone: document.getElementById("telefone").value,
        email: document.getElementById("email").value,
        profissao: document.getElementById("profissao").value,
        estadoCivil: document.getElementById("estadoCivil").value,
        queixa: document.getElementById("queixa").value,
        tempo: document.getElementById("tempo").value,
        doenca: document.querySelector('input[name="doenca"]:checked')?.value || "",
        doencaDetalhe: document.getElementById("doencaDetalhe").value,
        alergia: document.querySelector('input[name="alergia"]:checked')?.value || "",
        alergiaDetalhe: document.getElementById("alergiaDetalhe").value,
        medicamento: document.querySelector('input[name="medicamento"]:checked')?.value || "",
        medicamentoDetalhe: document.getElementById("medicamentoDetalhe").value,
        cirurgia: document.getElementById("cirurgia").value,
        historicoFamiliar: document.getElementById("historicoFamiliar").value,
        atividade: document.getElementById("atividade").value,
        alimentacao: document.getElementById("alimentacao").value,
        sono: document.getElementById("sono").value,
        alcool: document.getElementById("alcool").value,
        fumante: document.getElementById("fumante").value,
        peso: document.getElementById("peso").value,
        altura: document.getElementById("altura").value,
        pressao: document.getElementById("pressao").value,
        observacoes: document.getElementById("observacoes").value,
        profissional: document.getElementById("profissional").value,
        dataAtendimento: dataAtendimento.value
    };

    console.log("Ficha de anamnese:", dados);

    alert("Ficha preenchida e validada com sucesso!");

    window.print();
});

// Limpar formulário
form.addEventListener("reset", function() {
    setTimeout(function() {
        idade.value = "";
        dataAtendimento.value = new Date().toISOString().split("T")[0];
    }, 0);
});
