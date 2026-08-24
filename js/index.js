document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('start').onclick = () =>
    (location.href = currentUser() ? 'dashboard.html' : 'login.html')
})
