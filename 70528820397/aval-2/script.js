// Catálogo de veículos da loja
const cars = [
    { id: 1, model: "Honda Civic Touring", year: 2023, km: "22.000 km", category: "Sedan", price: 148900.00 },
    { id: 2, model: "Toyota Corolla Cross XRE", year: 2024, km: "15.500 km", category: "SUV", price: 162000.00 },
    { id: 3, model: "Volkswagen Polo Highline", year: 2023, km: "31.000 km", category: "Hatch", price: 94500.00 },
    { id: 4, model: "Fiat Toro Volcano 4x4", year: 2022, km: "45.000 km", category: "Picape", price: 139900.00 },
    { id: 5, model: "Hyundai Creta Platinum", year: 2024, km: "10.200 km", category: "SUV", price: 145000.00 },
    { id: 6, model: "Chevrolet Onix Premier", year: 2023, km: "28.400 km", category: "Hatch", price: 88900.00 }
];

let selectedCars = [];

// Elementos do DOM
const carsContainer = document.getElementById('carsContainer');
const interestList = document.getElementById('interestList');
const garageTotal = document.getElementById('garageTotal');
const searchInput = document.getElementById('searchInput');
const categoryFilter = document.getElementById('categoryFilter');
const scheduleBtn = document.getElementById('scheduleBtn');
const emptyGarageMsg = document.getElementById('emptyGarage');

// Formatar moeda para o padrão brasileiro
function formatCurrency(value) {
    return value.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

// Renderizar os veículos na tela
function renderCars(carsArray) {
    carsContainer.innerHTML = '';

    if (carsArray.length === 0) {
        carsContainer.innerHTML = '<p style="grid-column: 1/-1; text-align: center;">Nenhum veículo encontrado com esses filtros.</p>';
        return;
    }

    carsArray.forEach(car => {
        const card = document.createElement('div');
        card.classList.add('car-card');

        card.innerHTML = `
            <div>
                <span class="car-badge">${car.category}</span>
                <h3>${car.model}</h3>
                <p class="car-specs">Ano: ${car.year} • ${car.km}</p>
            </div>
            <div>
                <p class="car-price">R$ ${formatCurrency(car.price)}</p>
                <button onclick="addToGarage(${car.id})">Tenho Interesse</button>
            </div>
        `;

        carsContainer.appendChild(card);
    });
}

// Adicionar veículo à lista de interesse
function addToGarage(carId) {
    const alreadySelected = selectedCars.some(c => c.id === carId);
    if (alreadySelected) {
        alert('Este veículo já está na sua lista de interesse.');
        return;
    }

    const car = cars.find(c => c.id === carId);
    if (car) {
        selectedCars.push(car);
        updateGarage();
    }
}

// Remover veículo da lista de interesse
function removeFromGarage(carId) {
    selectedCars = selectedCars.filter(c => c.id !== carId);
    updateGarage();
}

// Atualizar a exibição da garagem
function updateGarage() {
    interestList.innerHTML = '';

    if (selectedCars.length === 0) {
        emptyGarageMsg.style.display = 'block';
        garageTotal.textContent = '0,00';
        return;
    }

    emptyGarageMsg.style.display = 'none';
    let total = 0;

    selectedCars.forEach(car => {
        total += car.price;
        const li = document.createElement('li');
        li.innerHTML = `
            <span><strong>${car.model}</strong> (${car.year})</span>
            <div>
                <span>R$ ${formatCurrency(car.price)}</span>
                <button class="remove-btn" onclick="removeFromGarage(${car.id})">Remover</button>
            </div>
        `;
        interestList.appendChild(li);
    });

    garageTotal.textContent = formatCurrency(total);
}

// Filtrar por texto e categoria simultaneamente
function filterCars() {
    const searchTerm = searchInput.value.toLowerCase();
    const selectedCategory = categoryFilter.value;

    const filtered = cars.filter(car => {
        const matchesName = car.model.toLowerCase().includes(searchTerm);
        const matchesCategory = selectedCategory === 'todos' || car.category === selectedCategory;
        return matchesName && matchesCategory;
    });

    renderCars(filtered);
}

searchInput.addEventListener('input', filterCars);
categoryFilter.addEventListener('change', filterCars);

// Agendar test-drive ou enviar proposta
scheduleBtn.addEventListener('click', () => {
    if (selectedCars.length === 0) {
        alert('Selecione pelo menos um veículo antes de agendar.');
        return;
    }
    alert(`Solicitação enviada com sucesso para ${selectedCars.length} veículo(s)! Nossa equipe entrará em contato.`);
    selectedCars = [];
    updateGarage();
});

// Inicializar catálogo
renderCars(cars);