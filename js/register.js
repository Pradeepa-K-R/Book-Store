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
  if (!/^[^\s@]+@example\.test$/.test(email))
    return alert('Use a fictional @example.test email.')
  if (phone !== '0000000000')
    return alert('Use the sample phone 0000000000.')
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
