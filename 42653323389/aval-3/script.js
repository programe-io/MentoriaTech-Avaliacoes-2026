
const formulario = document.getElementById("formAnamnese");
const listaAnamneses = document.getElementById("listaAnamneses");

let anamneses = JSON.parse(
    localStorage.getItem("anamnesesNutricionais")
) || [];

function salvarDados() {
    localStorage.setItem(
        "anamnesesNutricionais",
        JSON.stringify(anamneses)
    );
}

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const paciente = {
        id: Date.now(),
        nome: document.getElementById("nome").value.trim(),
        nascimento: document.getElementById("nascimento").value,
        telefone: document.getElementById("telefone").value,
        email: document.getElementById("email").value,
        sexo: document.getElementById("sexo").value,
        profissao: document.getElementById("profissao").value,
        peso: document.getElementById("peso").value,
        altura: document.getElementById("altura").value,
        objetivo: document.getElementById("objetivo").value,
        doencas: document.getElementById("doencas").value,
        medicamentos: document.getElementById("medicamentos").value,
        alergias: document.getElementById("alergias").value,
        refeicoes: document.getElementById("refeicoes").value,
        agua: document.getElementById("agua").value,
        cafe: document.getElementById("cafe").value,
        almoco: document.getElementById("almoco").value,
        jantar: document.getElementById("jantar").value,
        preferencias: document.getElementById("preferencias").value,
        observacoes: document.getElementById("observacoes").value
    };

    if (!paciente.nome || !paciente.nascimento) {
        alert("Preencha o nome e a data de nascimento.");
        return;
    }

    anamneses.push(paciente);

    salvarDados();

    formulario.reset();

    mostrarAnamneses();

    alert("Anamnese cadastrada com sucesso!");
});

function mostrarAnamneses() {
    listaAnamneses.innerHTML = "";

    if (anamneses.length === 0) {
        const mensagem = document.createElement("p");
        mensagem.textContent = "Nenhuma anamnese cadastrada.";
        listaAnamneses.appendChild(mensagem);
        return;
    }

    anamneses.forEach(function(paciente) {
        const card = document.createElement("div");
        card.className = "paciente";

        const titulo = document.createElement("h4");
        titulo.textContent = paciente.nome;

        const objetivo = document.createElement("p");
        objetivo.textContent =
            "Objetivo: " + (paciente.objetivo || "Não informado");

        const telefone = document.createElement("p");
        telefone.textContent =
            "Telefone: " + (paciente.telefone || "Não informado");

        const imprimir = document.createElement("button");
        imprimir.textContent = "Imprimir ficha";
        imprimir.className = "btn-imprimir";

        imprimir.addEventListener("click", function() {
            imprimirAnamnese(paciente.id);
        });

        const excluir = document.createElement("button");
        excluir.textContent = "Excluir";
        excluir.className = "btn-excluir";

        excluir.addEventListener("click", function() {
            excluirAnamnese(paciente.id);
        });

        card.appendChild(titulo);
        card.appendChild(objetivo);
        card.appendChild(telefone);
        card.appendChild(imprimir);
        card.appendChild(excluir);

        listaAnamneses.appendChild(card);
    });
}

function excluirAnamnese(id) {
    const confirmar = confirm(
        "Deseja realmente excluir esta anamnese?"
    );

    if (!confirmar) {
        return;
    }

    anamneses = anamneses.filter(function(paciente) {
        return paciente.id !== id;
    });

    salvarDados();
    mostrarAnamneses();

    alert("Anamnese excluída!");
}

function imprimirAnamnese(id) {
    const paciente = anamneses.find(function(item) {
        return item.id === id;
    });

    if (!paciente) return;

    const janela = window.open("", "_blank");

    if (!janela) {
        alert("Permita a abertura de janelas para imprimir.");
        return;
    }

    const campos = [
        ["Nome", paciente.nome],
        ["Nascimento", paciente.nascimento],
        ["Telefone", paciente.telefone],
        ["E-mail", paciente.email],
        ["Sexo", paciente.sexo],
        ["Profissão", paciente.profissao],
        ["Peso", paciente.peso ? paciente.peso + " kg" : ""],
        ["Altura", paciente.altura ? paciente.altura + " cm" : ""],
        ["Objetivo", paciente.objetivo],
        ["Condições de saúde", paciente.doencas],
        ["Medicamentos", paciente.medicamentos],
        ["Alergias e intolerâncias", paciente.alergias],
        ["Refeições diárias", paciente.refeicoes],
        ["Consumo de água", paciente.agua],
        ["Café da manhã", paciente.cafe],
        ["Almoço", paciente.almoco],
        ["Jantar", paciente.jantar],
        ["Preferências alimentares", paciente.preferencias],
        ["Observações", paciente.observacoes]
    ];

    const conteudo = campos.map(function(campo) {
        return `
            <div class="item">
                <strong>${campo[0]}:</strong>
                <p>${campo[1] || "Não informado"}</p>
            </div>
        `;
    }).join("");

    janela.document.write(`
        <!DOCTYPE html>
        <html lang="pt-BR">
        <head>
            <meta charset="UTF-8">
            <title>Ficha de Anamnese</title>

            <style>
                body {
                    font-family: Arial, sans-serif;
                    padding: 30px;
                    color: #333;
                }

                h1 {
                    color: #16865c;
                    text-align: center;
                }

                h2 {
                    border-bottom: 2px solid #16865c;
                    padding-bottom: 10px;
                }

                .item {
                    margin: 15px 0;
                    border-bottom: 1px solid #ddd;
                    padding-bottom: 8px;
                }

                .item p {
                    margin-top: 5px;
                    white-space: pre-wrap;
                }

                @media print {
                    body {
                        padding: 10px;
                    }
                }
            </style>
        </head>

        <body>
            <h1>NutriVida</h1>
            <h2>Ficha de Anamnese Nutricional</h2>

            ${conteudo}

            <script>
                window.onload = function() {
                    window.print();
                };
            <\/script>
        </body>
        </html>
    `);

    janela.document.close();
}

mostrarAnamneses();
