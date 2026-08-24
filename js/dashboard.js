if (!requireAuth()) throw new Error('auth')
function openCategory (category) {
  location.href = 'category.html?category=' + encodeURIComponent(category)
}
document.addEventListener('DOMContentLoaded', () => {
  const u = currentUser()
  document.getElementById('welcomeName').textContent =
    u?.name?.split(' ')[0] || 'Reader'
  const categoryGrid = document.getElementById('categoryGrid')
  if (categoryGrid) {
    categoryGrid.innerHTML = Object.entries(CATEGORIES)
      .map(
        ([k, v]) =>
          `<button class="category-card" onclick="openCategory('${k}')"><span>${
            v.icon
          }</span><strong>${v.label}</strong><small>${
            BOOKS.filter(b => b.category === k).length
          } books</small></button>`
      )
      .join('')
  }
  const featured = document.getElementById('featuredBooks')
  featured.innerHTML = BOOKS.slice(0, 6).map(productCard).join('')
  document.getElementById('exploreBtn').onclick = () =>
    (location.href = 'category.html')
  document.getElementById('cartIcon').onclick = () =>
    (location.href = 'cart.html')
  document.getElementById('profileIcon').onclick = () =>
    (location.href = 'profile.html')
  document.getElementById('ordersIcon').onclick = () =>
    (location.href = 'orders.html')
})
