
const veiculos = [
    {
        id: 1,
        nome: "BMW M4",
        categoria: "Esportivo",
        ano: 2025,
        cambio: "Automático",
        combustivel: "Gasolina",
        potencia: "510 cv",
        preco: 799900,
        imagem: "🏎️"
    },
    {
        id: 2,
        nome: "Toyota Corolla",
        categoria: "Sedan",
        ano: 2025,
        cambio: "Automático",
        combustivel: "Flex",
        potencia: "175 cv",
        preco: 149900,
        imagem: "🚘"
    },
    {
        id: 3,
        nome: "Jeep Compass",
        categoria: "SUV",
        ano: 2025,
        cambio: "Automático",
        combustivel: "Flex",
        potencia: "185 cv",
        preco: 189900,
        imagem: "🚙"
    },
    {
        id: 4,
        nome: "Ford Ranger",
        categoria: "Picape",
        ano: 2025,
        cambio: "Automático",
        combustivel: "Diesel",
        potencia: "250 cv",
        preco: 289900,
        imagem: "🛻"
    },
    {
        id: 5,
        nome: "Honda Civic",
        categoria: "Sedan",
        ano: 2025,
        cambio: "Automático",
        combustivel: "Híbrido",
        potencia: "184 cv",
        preco: 249900,
        imagem: "🚗"
    },
    {
        id: 6,
        nome: "Porsche 911",
        categoria: "Esportivo",
        ano: 2025,
        cambio: "Automático",
        combustivel: "Gasolina",
        potencia: "480 cv",
        preco: 1150000,
        imagem: "🏎️"
    },
    {
        id: 7,
        nome: "Audi Q5",
        categoria: "SUV",
        ano: 2025,
        cambio: "Automático",
        combustivel: "Gasolina",
        potencia: "265 cv",
        preco: 359900,
        imagem: "🚙"
    },
    {
        id: 8,
        nome: "Fiat Toro",
        categoria: "Picape",
        ano: 2025,
        cambio: "Automático",
        combustivel: "Flex",
        potencia: "185 cv",
        preco: 139900,
        imagem: "🛻"
    }
];

let favoritos = JSON.parse(
    localStorage.getItem("primeFavoritos") || "[]"
);

let apenasFavoritos = false;
let carroSelecionado = null;

const lista = document.getElementById("listaVeiculos");
const pesquisa = document.getElementById("pesquisa");
const categoria = document.getElementById("categoria");
const preco = document.getElementById("preco");
const modal = document.getElementById("modal");

function dinheiro(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

function mostrarVeiculos() {

    const busca = pesquisa.value.toLowerCase().trim();

    const filtrados = veiculos.filter(carro => {

        const nomeCorreto =
            carro.nome.toLowerCase().includes(busca);

        const categoriaCorreta =
            categoria.value === "todos" ||
            carro.categoria === categoria.value;

        const precoCorreto =
            preco.value === "todos" ||
            carro.preco <= Number(preco.value);

        const favoritoCorreto =
            !apenasFavoritos ||
            favoritos.includes(carro.id);

        return nomeCorreto &&
            categoriaCorreta &&
            precoCorreto &&
            favoritoCorreto;
    });

    lista.innerHTML = "";

    if (filtrados.length === 0) {
        lista.innerHTML =
            "<p>Nenhum veículo encontrado.</p>";
        return;
    }

    filtrados.forEach(carro => {

        const salvo = favoritos.includes(carro.id);

        lista.innerHTML += `
            <article class="carro">

                <button
                    class="favorito ${salvo ? "ativo" : ""}"
                    aria-label="Favoritar ${carro.nome}"
                    aria-pressed="${salvo}"
                    onclick="favoritar(${carro.id})">

                    ${salvo ? "♥" : "♡"}

                </button>

                <div class="imagem-carro">
                    ${carro.imagem}
                </div>

                <div class="informacoes">

                    <span class="categoria">
                        ${carro.categoria}
                    </span>

                    <h3>${carro.nome}</h3>

                    <div class="especificacoes">
                        <span>📅 ${carro.ano}</span>
                        <span>⚙ ${carro.cambio}</span>
                        <span>⛽ ${carro.combustivel}</span>
                    </div>

                    <p class="preco">
                        ${dinheiro(carro.preco)}
                    </p>

                    <button onclick="verDetalhes(${carro.id})">
                        Ver detalhes
                    </button>

                </div>

            </article>
        `;
    });
}

function favoritar(id) {

    if (favoritos.includes(id)) {
        favoritos = favoritos.filter(item => item !== id);
    } else {
        favoritos.push(id);
    }

    localStorage.setItem(
        "primeFavoritos",
        JSON.stringify(favoritos)
    );

    mostrarVeiculos();
}

document.getElementById("favoritos")
    .addEventListener("click", function() {

        apenasFavoritos = !apenasFavoritos;

        this.classList.toggle("ativo", apenasFavoritos);

        this.setAttribute(
            "aria-pressed",
            String(apenasFavoritos)
        );

        this.textContent = apenasFavoritos
            ? "Ver todos"
            : "♡ Favoritos";

        mostrarVeiculos();
    });

pesquisa.addEventListener("input", mostrarVeiculos);
categoria.addEventListener("change", mostrarVeiculos);
preco.addEventListener("change", mostrarVeiculos);

function verDetalhes(id) {

    carroSelecionado = veiculos.find(
        carro => carro.id === id
    );

    const carro = carroSelecionado;

    document.getElementById("detalhes").innerHTML = `
        <div class="imagem-carro">
            ${carro.imagem}
        </div>

        <h2>${carro.nome}</h2>

        <p>Categoria: ${carro.categoria}</p>
        <p>Ano: ${carro.ano}</p>
        <p>Câmbio: ${carro.cambio}</p>
        <p>Combustível: ${carro.combustivel}</p>
        <p>Potência: ${carro.potencia}</p>

        <h2 class="preco">
            ${dinheiro(carro.preco)}
        </h2>
    `;

    modal.showModal();
}

document.getElementById("fechar")
    .addEventListener("click", () => {
        modal.close();
    });

modal.addEventListener("click", evento => {
    if (evento.target === modal) {
        modal.close();
    }
});

const modelo = document.getElementById("modelo");

veiculos.forEach(carro => {

    const opcao = document.createElement("option");

    opcao.value = carro.id;
    opcao.textContent =
        `${carro.nome} - ${dinheiro(carro.preco)}`;

    modelo.appendChild(opcao);
});

document.getElementById("simularCarro")
    .addEventListener("click", () => {

        modelo.value = carroSelecionado.id;

        document.getElementById("resultado").innerHTML = "";

        modal.close();

        document.getElementById("financiamento")
            .scrollIntoView({ behavior: "smooth" });
    });

document.getElementById("formulario")
    .addEventListener("submit", evento => {

        evento.preventDefault();

        const carro = veiculos.find(
            item => item.id === Number(modelo.value)
        );

        const entrada = Number(
            document.getElementById("entrada").value
        );

        const parcelas = Number(
            document.getElementById("parcelas").value
        );

        const juros = Number(
            document.getElementById("juros").value
        ) / 100;

        const resultado =
            document.getElementById("resultado");

        if (!carro || entrada < 0 || entrada > carro.preco) {

            resultado.textContent =
                "Informe um valor de entrada válido.";

            return;
        }

        const financiado = carro.preco - entrada;

        let parcela;

        if (juros === 0) {
            parcela = financiado / parcelas;
        } else {
            parcela = financiado * juros /
                (1 - Math.pow(1 + juros, -parcelas));
        }

        const total = entrada + parcela * parcelas;

        resultado.innerHTML = `
            <h3>${carro.nome}</h3>

            <p>Valor do veículo:
                ${dinheiro(carro.preco)}
            </p>

            <p>Entrada: ${dinheiro(entrada)}</p>

            <p>Valor financiado:
                ${dinheiro(financiado)}
            </p>

            <h3>
                ${parcelas}x de ${dinheiro(parcela)}
            </h3>

            <p>Total com juros: ${dinheiro(total)}</p>

            <p>Juros totais:
                ${dinheiro(total - carro.preco)}
            </p>
        `;
    });

mostrarVeiculos();
