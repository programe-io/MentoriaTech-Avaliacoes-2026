
const carros = [
    {
        id: 1,
        marca: "Toyota",
        modelo: "Corolla XEI",
        categoria: "Sedan",
        ano: 2023,
        km: "25.000 km",
        preco: 145900,
        imagem: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=700"
    },
    {
        id: 2,
        marca: "Honda",
        modelo: "Civic Touring",
        categoria: "Sedan",
        ano: 2022,
        km: "32.000 km",
        preco: 159900,
        imagem: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=700"
    },
    {
        id: 3,
        marca: "Jeep",
        modelo: "Compass Limited",
        categoria: "SUV",
        ano: 2024,
        km: "12.000 km",
        preco: 189900,
        imagem: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=700"
    },
    {
        id: 4,
        marca: "Volkswagen",
        modelo: "Golf GTI",
        categoria: "Hatch",
        ano: 2021,
        km: "40.000 km",
        preco: 139900,
        imagem: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=700"
    },
    {
        id: 5,
        marca: "BMW",
        modelo: "BMW Série 3",
        categoria: "Sedan",
        ano: 2023,
        km: "18.000 km",
        preco: 249900,
        imagem: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=700"
    },
    {
        id: 6,
        marca: "Hyundai",
        modelo: "Creta Platinum",
        categoria: "SUV",
        ano: 2024,
        km: "9.000 km",
        preco: 149900,
        imagem: "https://images.unsplash.com/photo-1519245659620-e859806a8d3b?w=700"
    },
    {
        id: 7,
        marca: "Chevrolet",
        modelo: "Onix LT",
        categoria: "Hatch",
        ano: 2022,
        km: "35.000 km",
        preco: 79900,
        imagem: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=700"
    },
    {
        id: 8,
        marca: "Porsche",
        modelo: "911 Carrera",
        categoria: "Esportivo",
        ano: 2023,
        km: "8.000 km",
        preco: 799900,
        imagem: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=700"
    },
    {
        id: 9,
        marca: "Ford",
        modelo: "Territory",
        categoria: "SUV",
        ano: 2023,
        km: "22.000 km",
        preco: 139900,
        imagem: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=700"
    }
];

// Configure seu número de WhatsApp.
// Use DDI + DDD + número, somente números.
const WHATSAPP = "5500000000000";

// Formatar valores em reais
function formatarPreco(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

// Mostrar veículos
function mostrarCarros(lista) {

    const container = document.getElementById("lista-carros");

    container.innerHTML = "";

    if (lista.length === 0) {
        container.innerHTML = `
            <p class="empty">
                Nenhum veículo encontrado.
                Tente outra pesquisa!
            </p>
        `;
        return;
    }

    lista.forEach(carro => {

        const mensagem = encodeURIComponent(
            `Olá! Tenho interesse no veículo ${carro.marca} ${carro.modelo}, ano ${carro.ano}. Gostaria de mais informações.`
        );

        const linkWhatsApp =
            `https://wa.me/${WHATSAPP}?text=${mensagem}`;

        container.innerHTML += `
            <div class="car-card">

                <img
                    src="${carro.imagem}"
                    alt="${carro.marca} ${carro.modelo}"
                    loading="lazy">

                <div class="car-info">

                    <span class="car-category">
                        ${carro.categoria}
                    </span>

                    <h3>
                        ${carro.marca} ${carro.modelo}
                    </h3>

                    <div class="car-details">
                        <span>📅 ${carro.ano}</span>
                        <span>🛣️ ${carro.km}</span>
                    </div>

                    <div class="car-price">
                        ${formatarPreco(carro.preco)}
                    </div>

                    <a
                        href="${linkWhatsApp}"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="contact-button">
                        CONSULTAR VEÍCULO →
                    </a>

                </div>
            </div>
        `;
    });
}

// Pesquisar e filtrar veículos
function filtrarCarros() {

    const pesquisa = document
        .getElementById("pesquisa")
        .value.toLowerCase()
        .trim();

    const categoria = document
        .getElementById("categoria")
        .value;

    const ordenacao = document
        .getElementById("ordenacao")
        .value;

    let resultado = carros.filter(carro => {

        const nomeCompleto =
            `${carro.marca} ${carro.modelo}`.toLowerCase();

        const nomeCombina =
            nomeCompleto.includes(pesquisa);

        const categoriaCombina =
            categoria === "Todos" ||
            carro.categoria === categoria;

        return nomeCombina && categoriaCombina;
    });

    // Organizar por preço
    if (ordenacao === "menor") {
        resultado.sort((a, b) => a.preco - b.preco);
    }

    if (ordenacao === "maior") {
        resultado.sort((a, b) => b.preco - a.preco);
    }

    mostrarCarros(resultado);
}

// Iniciar site
mostrarCarros(carros);
