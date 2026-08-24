if (!requireAuth()) throw new Error('auth')
document.addEventListener('DOMContentLoaded', () => {
  const u = currentUser()
  const orders = JSON.parse(localStorage.getItem('bs_orders') || '[]').filter(
    o => o.userId === u.id
  )
  document.getElementById('orders').innerHTML = orders.length
    ? orders
        .map(
          o =>
            `<article class="order-card"><div class="order-head"><div><strong>Order #${
              o.id
            }</strong><small>${new Date(o.date).toLocaleString(
              'en-IN'
            )}</small></div><span class="status">${
              o.status
            }</span></div><div class="order-books">${o.items
              .map(
                b =>
                  `<div><img src="${cover(
                    b
                  )}" onerror="this.src='https://placehold.co/60x80?text=Book'"/><span>${
                    b.name
                  } × ${b.qty}</span><b>${money(b.price * b.qty)}</b></div>`
              )
              .join('')}</div><div class="order-foot"><span>Payment: ${
              o.payment
            }</span><strong>Total: ${money(o.total)}</strong></div></article>`
        )
        .join('')
    : `<div class="empty"><div>📦</div><h2>No orders yet</h2><p>Your future bookshelf is waiting.</p><button class="primary" onclick="location.href='category.html'">Start Shopping</button></div>`
})
