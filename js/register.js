function showPassword () {
  const p = document.getElementById('password')
  p.type = p.type === 'password' ? 'text' : 'password'
}
function register () {
  const name = document.getElementById('name').value.trim()
  const email = document.getElementById('email').value.trim().toLowerCase()
  const phone = document.getElementById('phone').value.trim()
  const password = document.getElementById('password').value
  const confirm = document.getElementById('confirm').value
  if (!name || !email || !phone || !password || !confirm)
    return alert('Please fill all fields!')
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    return alert('Please enter a valid email.')
  if (!/^\d{10}$/.test(phone.replace(/\D/g, '')))
    return alert('Please enter a valid 10-digit mobile number.')
  if (password.length < 6)
    return alert('Password must contain at least 6 characters.')
  if (password !== confirm) return alert('Passwords do not match!')
  const users = getUsers()
  if (users.some(u => u.email === email))
    return alert('An account with this email already exists.')
  users.push({
    id: crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(),
    name,
    email,
    phone,
    password,
    createdAt: new Date().toISOString()
  })
  saveUsers(users)
  alert('Registration successful! Please login.')
  location.href = 'login.html'
}
