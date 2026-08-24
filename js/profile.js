if (!requireAuth()) throw new Error('auth')
document.addEventListener('DOMContentLoaded', () => {
  const u = currentUser()
  document.getElementById('name').value = u.name || ''
  document.getElementById('email').value = u.email || ''
  document.getElementById('phone').value = u.phone || ''
  document.getElementById('profileName').textContent = u.name
  document.getElementById('profileEmail').textContent = u.email
  document.getElementById('saveProfile').onclick = saveProfile
})
function saveProfile () {
  const name = document.getElementById('name').value.trim(),
    phone = document.getElementById('phone').value.trim()
  if (!name || !/^\d{10}$/.test(phone.replace(/\D/g, '')))
    return alert('Enter a valid name and 10-digit phone number.')
  const u = currentUser()
  u.name = name
  u.phone = phone
  const users = getUsers()
  const i = users.findIndex(x => x.id === u.id)
  if (i >= 0) {
    users[i] = { ...users[i], name, phone }
    saveUsers(users)
  }
  if (localStorage.getItem('bs_currentUser'))
    localStorage.setItem('bs_currentUser', JSON.stringify(u))
  else sessionStorage.setItem('bs_currentUser', JSON.stringify(u))
  document.getElementById('profileName').textContent = name
  toast('Profile updated')
}
