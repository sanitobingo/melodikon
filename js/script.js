document.addEventListener('DOMContentLoaded', function() {
var cardsContainer = document.querySelector('.kartochki');
var cards = Array.from(document.querySelectorAll('.card-item'));
var searchInput = document.getElementById('searchInput');
var sortSelect = document.getElementById('sortSelect');
if (!cardsContainer || !searchInput || !sortSelect) return;

function updateDisplay() {
var searchTerm = searchInput.value.toLowerCase().trim();
var sortValue = sortSelect.value;

var filtered = cards.filter(function(card) {
var name = card.querySelector('h3')?.textContent?.toLowerCase() || '';
return name.includes(searchTerm);
});

if (sortValue === 'name') {
filtered.sort(function(a, b) {
var nameA = a.querySelector('h3').textContent;
var nameB = b.querySelector('h3').textContent;
return nameA.localeCompare(nameB, 'ru');
});
} else if (sortValue === 'nameDesc') {
filtered.sort(function(a, b) {
var nameA = a.querySelector('h3').textContent;
var nameB = b.querySelector('h3').textContent;
return nameB.localeCompare(nameA, 'ru');
});
} else if (sortValue === 'type') {
filtered.sort(function(a, b) {
var typeA = a.dataset.type || '';
var typeB = b.dataset.type || '';
return typeA.localeCompare(typeB, 'ru');
});
}

cards.forEach(function(card) { card.remove(); });
filtered.forEach(function(card) { cardsContainer.appendChild(card); });
}

searchInput.addEventListener('input', updateDisplay);
sortSelect.addEventListener('change', updateDisplay);
updateDisplay();

// Открытие/закрытие выпадающего меню
document.querySelector('.filter-btn')?.addEventListener('click', function(e) {
e.stopPropagation();
document.querySelector('.dropdown-content')?.classList.toggle('show');
});

document.addEventListener('click', function(e) {
var dropdown = document.querySelector('.filter-dropdown');
if (dropdown && !dropdown.contains(e.target)) {
document.querySelector('.dropdown-content')?.classList.remove('show');
}
});
});




function toggleMenu() {
    document.querySelector('.menu').classList.toggle('active');
}