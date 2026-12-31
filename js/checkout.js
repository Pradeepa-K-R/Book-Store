if (!requireAuth()) throw new Error('auth')
function renderCheckout () {
  const items = cartDetails()
  if (!items.length) {
    document.getElementById(
      'checkoutContent'
    ).innerHTML = `<div class="empty"><div>🛒</div><h2>Your cart is empty</h2><button class="primary" onclick="location.href='category.html'">Browse Books</button></div>`
    return
  }
  const u = currentUser()
  document.getElementById('name').value = 'Demo Reader'
  document.getElementById('phone').value = '0000000000'
  document.getElementById('address').value = 'Sample delivery address (fictional)'
  document.getElementById('summary').innerHTML = items
    .map(
      b =>
        `<div class="summary-book"><div><strong>${b.name}</strong><small>${
          b.author
        } × ${b.qty}</small></div><b>${money(b.price * b.qty)}</b></div>`
    )
    .join('')
  const subtotal = cartTotal(),
    delivery = subtotal >= 999 ? 0 : 49,
    discount = subtotal >= 2000 ? Math.round(subtotal * 0.1) : 0
  document.getElementById('total').textContent = money(
    subtotal + delivery - discount
  )
  document.getElementById(
    'breakdown'
  ).innerHTML = `<div><span>Subtotal</span><b>${money(
    subtotal
  )}</b></div><div><span>Delivery</span><b>${
    delivery ? '₹49' : 'FREE'
  }</b></div><div><span>Discount</span><b>${
    discount ? '-' + money(discount) : '₹0'
  }</b></div>`
}
function placeOrder () {
  const name = document.getElementById('name').value.trim(),
    phone = document.getElementById('phone').value.trim(),
    address = document.getElementById('address').value.trim(),
    payment = document.querySelector('input[name="pay"]:checked')?.value
  if (!name || !phone || !address)
    return alert('Please complete your delivery details.')
  if (!/^\d{10}$/.test(phone.replace(/\D/g, '')))
    return alert('Please enter a valid 10-digit phone number.')
  const items = cartDetails()
  if (!items.length) return alert('Your cart is empty.')
  const subtotal = cartTotal(),
    delivery = subtotal >= 999 ? 0 : 49,
    discount = subtotal >= 2000 ? Math.round(subtotal * 0.1) : 0
  const order = {
    id: 'BS' + Date.now().toString().slice(-8),
    userId: currentUser().id,
    items,
    subtotal,
    delivery,
    discount,
    total: subtotal + delivery - discount,
    address,
    phone,
    payment,
    status: 'Confirmed',
    date: new Date().toISOString()
  }
  const orders = JSON.parse(localStorage.getItem('bs_orders') || '[]')
  orders.unshift(order)
  localStorage.setItem('bs_orders', JSON.stringify(orders))
  localStorage.removeItem('bs_cart')
  localStorage.setItem('bs_lastOrder', JSON.stringify(order))
  location.href = 'success.html'
}
document.addEventListener('DOMContentLoaded', renderCheckout)
