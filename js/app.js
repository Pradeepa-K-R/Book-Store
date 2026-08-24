function getUsers () {
  return JSON.parse(localStorage.getItem('bs_users') || '[]')
}
function saveUsers (v) {
  localStorage.setItem('bs_users', JSON.stringify(v))
}
function currentUser () {
  return JSON.parse(
    localStorage.getItem('bs_currentUser') ||
      sessionStorage.getItem('bs_currentUser') ||
      'null'
  )
}
function requireAuth () {
  if (!currentUser()) {
    location.href = 'login.html'
    return false
  }
  return true
}
function logout () {
  localStorage.removeItem('bs_currentUser')
  sessionStorage.removeItem('bs_currentUser')
  location.href = 'login.html'
}
function cart () {
  return JSON.parse(localStorage.getItem('bs_cart') || '[]')
}
function saveCart (v) {
  localStorage.setItem('bs_cart', JSON.stringify(v))
  updateCartCount()
}
function addToCart (id) {
  const c = cart()
  const item = c.find(x => x.id === id)
  if (item) item.qty++
  else c.push({ id, qty: 1 })
  saveCart(c)
  toast('Book added to your cart')
}
function removeFromCart (id) {
  saveCart(cart().filter(x => x.id !== id))
}
function cartQty () {
  return cart().reduce((s, x) => s + x.qty, 0)
}
function updateCartCount () {
  document
    .querySelectorAll('[data-cart-count]')
    .forEach(el => (el.textContent = cartQty()))
}
function getBook (id) {
  return BOOKS.find(b => b.id === id)
}
function cartDetails () {
  return cart()
    .map(x => ({ ...getBook(x.id), qty: x.qty }))
    .filter(Boolean)
}
function cartTotal () {
  return cartDetails().reduce((s, b) => s + b.price * b.qty, 0)
}
function toast (msg) {
  let t = document.getElementById('toast')
  if (!t) {
    t = document.createElement('div')
    t.id = 'toast'
    document.body.appendChild(t)
  }
  t.textContent = msg
  t.classList.add('show')
  clearTimeout(window.__toast)
  window.__toast = setTimeout(() => t.classList.remove('show'), 2200)
}
function nav () {
  const u = currentUser()
  document
    .querySelectorAll('[data-user-name]')
    .forEach(e => (e.textContent = u?.name?.split(' ')[0] || 'Guest'))
  updateCartCount()
}
function goSearch () {
  const q = (document.getElementById('globalSearch')?.value || '').trim()
  location.href =
    'category.html' + (q ? '?search=' + encodeURIComponent(q) : '')
}
function productCard (book) {
  return `<article class="book-card"><div class="cover-wrap"><img src="${cover(
    book
  )}" alt="${
    book.name
  }" onerror="this.src='https://placehold.co/400x560?text=Book'"/><button class="heart" aria-label="Favorite" onclick="toggleFavorite('${
    book.id
  }',this)">♡</button></div><div class="book-info"><span class="pill">${
    CATEGORIES[book.category].label
  }</span><h3>${book.name}</h3><p class="author">${
    book.author
  }</p><div class="rating"><span>${stars(book.rating)}</span> <small>${
    book.rating
  }</small></div><div class="price-row"><strong>${money(
    book.price
  )}</strong><button class="small-btn" onclick="addToCart('${
    book.id
  }')">Add to Cart</button></div><button class="details-btn" onclick="location.href='book.html?id=${
    book.id
  }'">View Details</button></div></article>`
}
function toggleFavorite (id, el) {
  let f = JSON.parse(localStorage.getItem('bs_favorites') || '[]')
  if (f.includes(id)) {
    f = f.filter(x => x !== id)
    el.textContent = '♡'
    toast('Removed from favorites')
  } else {
    f.push(id)
    el.textContent = '♥'
    toast('Added to favorites')
  }
  localStorage.setItem('bs_favorites', JSON.stringify(f))
}
function hydrateFavorites () {
  const f = JSON.parse(localStorage.getItem('bs_favorites') || '[]')
  document.querySelectorAll('.heart').forEach(el => {
    const m = el.getAttribute('onclick')?.match(/'([^']+)'/)
    if (m && f.includes(m[1])) el.textContent = '♥'
  })
}

document.addEventListener('DOMContentLoaded', () => {
  nav()
  hydrateFavorites()
  document.querySelectorAll('[data-logout]').forEach(e => (e.onclick = logout))
  document.querySelectorAll('[data-search]').forEach(e =>
    e.addEventListener('keydown', ev => {
      if (ev.key === 'Enter') goSearch()
    })
  )
})
