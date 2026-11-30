// Catálogo de calçados
const shoes = [
    { id: 1, name: "Tênis Esportivo Runner Pro", category: "Esportivo", sizes: [38, 40, 42], price: 299.90 },
    { id: 2, name: "Bota Casual Couro Marrom", category: "Casual", sizes: [40, 42], price: 349.90 },
    { id: 3, name: "Sandália Salto Bloco Nude", category: "Feminino", sizes: [36, 38], price: 159.90 },
    { id: 4, name: "Tênis Urbano Branco Clássico", category: "Casual", sizes: [36, 38, 40, 42], price: 219.90 },
    { id: 5, name: "Mocassim Social Preto", category: "Social", sizes: [40, 42], price: 249.50 },
    { id: 6, name: "Sapatilha Conforto Bege", category: "Feminino", sizes: [36, 38], price: 119.90 }
];

let bag = [];

// Elementos do DOM
const shoesContainer = document.getElementById('shoesContainer');
const bagList = document.getElementById('bagList');
const bagTotal = document.getElementById('bagTotal');
const searchInput = document.getElementById('searchInput');
const sizeFilter = document.getElementById('sizeFilter');
const checkoutBtn = document.getElementById('checkoutBtn');
const emptyBagMsg = document.getElementById('emptyBag');

// Formatar moeda para Real (R$)
function formatPrice(value) {
    return value.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

// Renderizar os calçados na tela
function renderShoes(shoesArray) {
    shoesContainer.innerHTML = '';

    if (shoesArray.length === 0) {
        shoesContainer.innerHTML = '<p style="grid-column: 1/-1; text-align: center;">Nenhum calçado encontrado para essa busca ou numeração.</p>';
        return;
    }

    shoesArray.forEach(shoe => {
        const card = document.createElement('div');
        card.classList.add('shoe-card');

        card.innerHTML = `
            <div>
                <span class="shoe-category">${shoe.category}</span>
                <h3>${shoe.name}</h3>
                <p class="shoe-sizes">Tamanhos: ${shoe.sizes.join(', ')}</p>
            </div>
            <div>
                <p class="shoe-price">R$ ${formatPrice(shoe.price)}</p>
                <button onclick="addToBag(${shoe.id})">Adicionar à Sacola</button>
            </div>
        `;

        shoesContainer.appendChild(card);
    });
}

// Adicionar calçado à sacola
function addToBag(shoeId) {
    const shoe = shoes.find(s => s.id === shoeId);
    if (shoe) {
        bag.push(shoe);
        updateBag();
    }
}

// Remover item específico da sacola pelo índice
function removeFromBag(index) {
    bag.splice(index, 1);
    updateBag();
}

// Atualizar exibição da sacola
function updateBag() {
    bagList.innerHTML = '';

    if (bag.length === 0) {
        emptyBagMsg.style.display = 'block';
        bagTotal.textContent = '0,00';
        return;
    }

    emptyBagMsg.style.display = 'none';
    let total = 0;

    bag.forEach((item, index) => {
        total += item.price;
        const li = document.createElement('li');
        li.innerHTML = `
            <span>${item.name}</span>
            <div>
                <span>R$ ${formatPrice(item.price)}</span>
                <button class="remove-btn" onclick="removeFromBag(${index})">X</button>
            </div>
        `;
        bagList.appendChild(li);
    });

    bagTotal.textContent = formatPrice(total);
}

// Filtrar por nome e numeração
function filterShoes() {
    const term = searchInput.value.toLowerCase();
    const selectedSize = sizeFilter.value;

    const filtered = shoes.filter(shoe => {
        const matchesName = shoe.name.toLowerCase().includes(term);
        const matchesSize = selectedSize === 'todos' || shoe.sizes.includes(Number(selectedSize));
        return matchesName && matchesSize;
    });

    renderShoes(filtered);
}

searchInput.addEventListener('input', filterShoes);
sizeFilter.addEventListener('change', filterShoes);

// Finalizar pedido
checkoutBtn.addEventListener('click', () => {
    if (bag.length === 0) {
        alert('Sua sacola está vazia! Adicione um calçado antes de finalizar.');
        return;
    }
    alert('Pedido realizado com sucesso! Obrigado por comprar na PassoFirme Calçados.');
    bag = [];
    updateBag();
});

// Inicializar catálogo
renderShoes(shoes);