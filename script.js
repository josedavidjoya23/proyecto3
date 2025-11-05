const data = ['Manzana', 'Banana', 'Cereza', 'Durazno', 'Fresa', 'Kiwi', 'Limón', 'Mango', 'Naranja', 'Pera'];
const searchInput = document.getElementById('search-input');
const searchBtn = document.getElementById('search-btn');
const resultsDiv = document.getElementById('results');

searchBtn.addEventListener('click', () => {
    const query = searchInput.value.toLowerCase();
    const filtered = data.filter(item => item.toLowerCase().includes(query));
    resultsDiv.innerHTML = filtered.length ? filtered.map(item => `<p>${item}</p>`).join('') : '<p>No se encontraron resultados.</p>';
});