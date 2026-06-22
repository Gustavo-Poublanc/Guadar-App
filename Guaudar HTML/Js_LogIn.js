document.querySelector('.toggle-password').addEventListener('click', function () {
  const input = document.getElementById('password');
  input.type = input.type === 'password' ? 'text' : 'password';
});

document.getElementById('loginForm').addEventListener('submit', function (e) {
  e.preventDefault();
  window.location.href = 'Home.html';
});
