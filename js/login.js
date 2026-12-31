function showPassword () {
  const p = document.getElementById('password')
  p.type = p.type === 'password' ? 'text' : 'password'
}
function login () {
  const email = document.getElementById('email').value.trim().toLowerCase()
  const password = document.getElementById('password').value
  const err = document.getElementById('error-msg')
  const users = getUsers()
  if (!email || !password) {
    err.textContent = 'Please fill all the fields!'
    err.style.display = 'block'
    return
  }
  const user = users.find(u => u.email === email && u.password === password)
  if (!user) {
    err.textContent = 'Invalid email or password.'
    err.style.display = 'block'
    return
  }
  err.style.display = 'none'
  const remember = document.getElementById('remember')?.checked
  if (remember) localStorage.setItem('bs_currentUser', JSON.stringify(user))
  else sessionStorage.setItem('bs_currentUser', JSON.stringify(user))
  localStorage.setItem('bs_cart', localStorage.getItem('bs_cart') || '[]')
  location.href = 'dashboard.html'
}
function forgotPassword () {
  const email = prompt('Enter your registered email:')?.trim().toLowerCase()
  if (!email) return
  const users = getUsers()
  const i = users.findIndex(u => u.email === email)
  if (i < 0) return alert('No account found with that email.')
  const p = prompt('Enter your new password:')
  if (!p) return
  users[i].password = p
  saveUsers(users)
  alert('Password updated. You can login now.')
}

function demoLogin () {
  const user = {id:'demo-bookstore', name:'Demo Reader', email:'reader@example.test', phone:'0000000000'};
  sessionStorage.setItem('bs_currentUser', JSON.stringify(user));
  location.href = 'dashboard.html';
}
