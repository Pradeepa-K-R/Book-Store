if (!requireAuth()) throw new Error('auth')
document.addEventListener('DOMContentLoaded', () => {
  const id = new URLSearchParams(location.search).get('id')
  const b = getBook(id) || BOOKS[0]
  document.title = b.name + ' | BookStore'
  document.getElementById(
    'bookDetail'
  ).innerHTML = `<div class="detail-cover"><img src="${cover(
    b
  )}" onerror="this.src='https://placehold.co/420x600?text=Book'"/></div><div class="detail-info"><span class="pill">${
    CATEGORIES[b.category].label
  }</span><h1>${b.name}</h1><p class="author">by ${
    b.author
  }</p><div class="rating">${stars(b.rating)} <small>${
    b.rating
  }/5</small></div><div class="detail-price">${money(
    b.price
  )}</div><p class="description">${
    b.description
  }</p><div class="actions"><button class="primary" onclick="addToCart('${
    b.id
  }')">Add to Cart</button><button class="secondary" onclick="location.href='cart.html'">Go to Cart</button></div><div class="meta"><span>✓ In Stock</span><span>✓ Free delivery over ₹999</span><span>✓ Secure checkout</span></div></div>`
})
