const form = document.getElementById("anamneseForm");

const resultado = document.getElementById("resultado");

const conteudoFicha = document.getElementById("conteudoFicha");

// Capturar respostas de Sim ou Não
function obterResposta(nome) {

    const selecionado = document.querySelector(
        `input[name="\${nome\}"]:checked`
    );

    return selecionado ? selecionado.value : "Não informado";
\}

// Criar parágrafo com segurança
function criarCampo(titulo, valor) {

    const paragrafo = document.createElement("p");

    const strong = document.createElement("strong");

    strong.textContent = titulo + ": ";

    const texto = document.createTextNode(
        valor.trim() || "Não informado"
    );

    paragrafo.appendChild(strong);
    paragrafo.appendChild(texto);

    return paragrafo;
\}

// Criar seção da ficha
function criarSecao(titulo, campos) {

    const secao = document.createElement("section");

    const cabecalho = document.createElement("h3");

    cabecalho.textContent = titulo;

    secao.appendChild(cabecalho);

    campos.forEach(campo => {
        secao.appendChild(campo);
    \});

    return secao;
\}

// Gerar ficha
form.addEventListener("submit", function(event) {

    event.preventDefault();

    const nome = document.getElementById("nome").value;

    const nascimento = document.getElementById("nascimento").value;

    const telefone = document.getElementById("telefone").value;

    const email = document.getElementById("email").value;

    const sexo = document.getElementById("sexo").value;

    const profissao = document.getElementById("profissao").value;

    const historico = document.getElementById("historico").value;

    const descricaoAlergia =
        document.getElementById("descricaoAlergia").value;

    const medicamentos =
        document.getElementById("medicamentos").value;

    const queixa = document.getElementById("queixa").value;

    const sintomas = document.getElementById("sintomas").value;

    const inicioSintomas =
        document.getElementById("inicioSintomas").value;

    const observacoes =
        document.getElementById("observacoes").value;

    const doenca = obterResposta("doenca");

    const alergia = obterResposta("alergia");

    const medicamento = obterResposta("medicamento");

    // Verificar data de nascimento
    const dataNascimento = new Date(
        nascimento + "T00:00:00"
    );

    const hoje = new Date();

    if (dataNascimento > hoje) {
        alert("A data de nascimento não pode ser futura.");
        return;
    \}

    // Limpar resultado anterior
    conteudoFicha.innerHTML = "";

    // Informações pessoais
    conteudoFicha.appendChild(
        criarSecao("1. Dados Pessoais", [

            criarCampo("Nome", nome),

            criarCampo("Nascimento", nascimento),

            criarCampo("Telefone", telefone),

            criarCampo("E-mail", email),

            criarCampo("Sexo", sexo),

            criarCampo("Profissão", profissao)

        ])
    );

    // Histórico de saúde
    conteudoFicha.appendChild(
        criarSecao("2. Histórico de Saúde", [

            criarCampo("Possui doença diagnosticada", doenca),

            criarCampo("Histórico de saúde", historico),

            criarCampo("Possui alergias", alergia),

            criarCampo("Descrição das alergias", descricaoAlergia)

        ])
    );

    // Medicamentos
    conteudoFicha.appendChild(
        criarSecao("3. Medicamentos", [

            criarCampo("Faz uso de medicamentos", medicamento),

            criarCampo("Medicamentos utilizados", medicamentos)

        ])
    );

    // Sintomas
    conteudoFicha.appendChild(
        criarSecao("4. Sintomas e Queixas", [

            criarCampo("Principal queixa", queixa),

            criarCampo("Sintomas", sintomas),

            criarCampo("Início dos sintomas", inicioSintomas)

        ])
    );

    // Observações
    conteudoFicha.appendChild(
        criarSecao("5. Observações Gerais", [

            criarCampo("Observações", observacoes)

        ])
    );

    // Mostrar resultado
    resultado.hidden = false;

    resultado.scrollIntoView({
        behavior: "smooth"
    \});

\});

// Limpar resultado ao limpar formulário
form.addEventListener("reset", function() {

    resultado.hidden = true;

    conteudoFicha.innerHTML = "";

\});$0