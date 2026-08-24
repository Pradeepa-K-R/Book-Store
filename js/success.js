document.addEventListener('DOMContentLoaded', () => {
  const o = JSON.parse(localStorage.getItem('bs_lastOrder') || 'null')
  if (!o) {
    location.href = 'dashboard.html'
    return
  }
  document.getElementById('orderId').textContent = '#' + o.id
  document.getElementById('successTotal').textContent = money(o.total)
  document.getElementById('successPayment').textContent = o.payment
})
