// script.js
async function registerUser() {
  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;

  const res = await fetch('http://localhost:5000/api/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email, password })
  });

  const data = await res.json();
  alert(data.message);
}

async function loginUser() {
  const email = document.getElementById('loginEmail').value;
  const password = document.getElementById('loginPassword').value;

  const res = await fetch('http://localhost:5000/api/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });

  const data = await res.json();

  if (data.success) {
    localStorage.setItem('user', JSON.stringify(data.user));
    window.location.href = 'dashboard.html';
  } else {
    alert(data.message);
  }
}

function logout() {
  localStorage.removeItem('user');
  window.location.href = 'login.html';
}

function loadDashboard() {
  const user = JSON.parse(localStorage.getItem('user'));
  if (!user) return (window.location.href = 'login.html');
  document.getElementById('userName').innerText = user.name;
  document.getElementById('walletBalance').innerText = `₦${user.wallet || 0}`;
}

document.addEventListener('DOMContentLoaded', loadDashboard);