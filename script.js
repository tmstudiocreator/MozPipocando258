const pins = [
  { title: 'Decoração minimalista', category: 'Casa', color: 'bege', size: 280 },
  { title: 'Look streetwear moderno', category: 'Moda', color: 'preto', size: 360 },
  { title: 'Receita de pipoca caramelizada', category: 'Comida', color: 'castanho', size: 240 },
  { title: 'Paisagem de montanha ao pôr do sol', category: 'Viagem', color: 'laranja', size: 320 },
  { title: 'Setup de gaming RGB', category: 'Tecnologia', color: 'roxo', size: 300 },
  { title: 'Bolo decorado para festa', category: 'Comida', color: 'rosa', size: 350 },
  { title: 'Sala com plantas tropicais', category: 'Casa', color: 'verde', size: 290 },
  { title: 'Ideias de unhas criativas', category: 'Beleza', color: 'vermelho', size: 260 },
  { title: 'Fotografia urbana noturna', category: 'Arte', color: 'azul', size: 340 },
  { title: 'Canto de leitura confortável', category: 'Casa', color: 'mostarda', size: 275 },
  { title: 'Tranças afro estilosas', category: 'Beleza', color: 'dourado', size: 330 },
  { title: 'Inspiração de logos modernos', category: 'Design', color: 'cinza', size: 245 },
];

const colorMap = {
  bege: '#ded0bf',
  preto: '#444',
  castanho: '#8d5a3b',
  laranja: '#d87a41',
  roxo: '#7c4dff',
  rosa: '#f47db0',
  verde: '#66b67a',
  vermelho: '#e6535f',
  azul: '#5d81df',
  mostarda: '#cda63c',
  dourado: '#ba9a47',
  cinza: '#8f8f8f',
};

const grid = document.querySelector('#pin-grid');
const toolbar = document.querySelector('.toolbar');
const searchForm = document.querySelector('#search-form');
const searchInput = document.querySelector('#search-input');
const emptyState = document.querySelector('#empty-state');
const template = document.querySelector('#pin-template');

let selectedCategory = 'Todas';
let searchQuery = '';

const categories = ['Todas', ...new Set(pins.map((pin) => pin.category))];

function makePlaceholder(pin) {
  const svg = encodeURIComponent(`
    <svg xmlns='http://www.w3.org/2000/svg' width='600' height='${pin.size}'>
      <rect width='100%' height='100%' fill='${colorMap[pin.color] ?? '#cccccc'}' />
      <text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' font-size='34' fill='rgba(255,255,255,0.95)' font-family='Poppins, sans-serif'>${pin.title}</text>
    </svg>
  `);

  return `data:image/svg+xml;charset=utf-8,${svg}`;
}

function renderToolbar() {
  toolbar.innerHTML = '';

  categories.forEach((category) => {
    const chip = document.createElement('button');
    chip.className = 'chip';
    chip.type = 'button';
    chip.dataset.category = category;
    chip.textContent = category;

    if (category === selectedCategory) chip.classList.add('active');

    chip.addEventListener('click', () => {
      selectedCategory = category;
      renderToolbar();
      renderPins();
    });

    toolbar.appendChild(chip);
  });
}

function filterPins() {
  return pins.filter((pin) => {
    const byCategory = selectedCategory === 'Todas' || pin.category === selectedCategory;
    const indexText = `${pin.title} ${pin.category} ${pin.color}`.toLowerCase();
    const bySearch = indexText.includes(searchQuery.toLowerCase());
    return byCategory && bySearch;
  });
}

function renderPins() {
  grid.innerHTML = '';
  const filteredPins = filterPins();
  emptyState.hidden = filteredPins.length > 0;

  filteredPins.forEach((pin) => {
    const card = template.content.cloneNode(true);
    const image = card.querySelector('.pin-image');
    const title = card.querySelector('.pin-title');
    const category = card.querySelector('.pin-category');

    image.src = makePlaceholder(pin);
    image.alt = pin.title;
    image.height = pin.size;

    title.textContent = pin.title;
    category.textContent = `${pin.category} • Cor: ${pin.color}`;

    grid.appendChild(card);
  });
}

searchForm.addEventListener('submit', (event) => {
  event.preventDefault();
  searchQuery = searchInput.value.trim();
  renderPins();
});

renderToolbar();
renderPins();
