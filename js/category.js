if (!requireAuth()) throw new Error('auth')
document.addEventListener('DOMContentLoaded', () => {
  const p = new URLSearchParams(location.search)
  const cat = p.get('category')
  const search = (p.get('search') || '').toLowerCase()
  const select = document.getElementById('categoryFilter')
  Object.entries(CATEGORIES).forEach(([k, v]) =>
    select.insertAdjacentHTML(
      'beforeend',
      `<option value="${k}">${v.label}</option>`
    )
  )
  if (cat) select.value = cat
  document.getElementById('searchInput').value = search
  renderBooks()
  select.onchange = renderBooks
  document.getElementById('searchBtn').onclick = renderBooks
  document.getElementById('searchInput').oninput = () => renderBooks()
  document.getElementById('sort').onchange = renderBooks
})
function renderBooks () {
  const cat = document.getElementById('categoryFilter').value
  const q = document.getElementById('searchInput').value.toLowerCase().trim()
  let arr = BOOKS.filter(
    b =>
      (!cat || b.category === cat) &&
      (!q || `${b.name} ${b.author} ${b.category}`.toLowerCase().includes(q))
  )
  const sort = document.getElementById('sort').value
  if (sort === 'low') arr.sort((a, b) => a.price - b.price)
  if (sort === 'high') arr.sort((a, b) => b.price - a.price)
  if (sort === 'rating') arr.sort((a, b) => b.rating - a.rating)
  document.getElementById('resultCount').textContent = `${arr.length} book${
    arr.length !== 1 ? 's' : ''
  } found`
  document.getElementById('booksGrid').innerHTML = arr.length
    ? arr.map(productCard).join('')
    : `<div class="empty"><div>📚</div><h2>No books found</h2><p>Try another search or category.</p></div>`
  hydrateFavorites()
}
