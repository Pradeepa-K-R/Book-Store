if (!requireAuth()) throw new Error('auth')
function renderCart () {
  const items = cartDetails()
  const wrap = document.getElementById('cartItems')
  if (!items.length) {
    wrap.innerHTML = `<div class="empty"><div>🛒</div><h2>Your cart is empty</h2><p>Find a good book and let the cart have something to do.</p><button class="primary" onclick="location.href='category.html'">Browse Books</button></div>`
    document.getElementById('summary').innerHTML = ''
    return
  }
  wrap.innerHTML = items
    .map(
      b =>
        `<div class="cart-item"><img src="${cover(
          b
        )}" onerror="this.src='https://placehold.co/180x250?text=Book'"/><div class="cart-details"><span class="pill">${
          CATEGORIES[b.category].label
        }</span><h2>${b.name}</h2><p>${b.author}</p><strong>${money(
          b.price
        )}</strong><div class="qty"><button onclick="changeQty('${
          b.id
        }',-1)">−</button><span>${b.qty}</span><button onclick="changeQty('${
          b.id
        }',1)">+</button></div></div><button class="remove-btn" onclick="deleteItem('${
          b.id
        }')"><i class="fa-solid fa-trash"></i> Remove</button></div>`
    )
    .join('')
  const subtotal = cartTotal()
  const delivery = subtotal >= 999 ? 0 : 49
  const discount = subtotal >= 2000 ? Math.round(subtotal * 0.1) : 0
  const total = subtotal + delivery - discount
  document.getElementById(
    'summary'
  ).innerHTML = `<h2>Order Summary</h2><div class="row"><span>Items (${cartQty()})</span><span>${money(
    subtotal
  )}</span></div><div class="row"><span>Delivery</span><span>${
    delivery ? '₹49' : 'FREE'
  }</span></div><div class="row"><span>Discount</span><span>${
    discount ? '-' + money(discount) : '₹0'
  }</span></div><hr><div class="row total"><span>Total</span><span>${money(
    total
  )}</span></div><button class="primary full" onclick="location.href='checkout.html'">Proceed to Checkout</button>`
}
function changeQty (id, d) {
  const c = cart()
  const x = c.find(i => i.id === id)
  if (x) {
    x.qty += d
    if (x.qty <= 0) return deleteItem(id)
    saveCart(c)
    renderCart()
  }
}
function deleteItem (id) {
  saveCart(cart().filter(x => x.id !== id))
  toast('Book removed from cart')
  renderCart()
}
document.addEventListener('DOMContentLoaded', renderCart)
