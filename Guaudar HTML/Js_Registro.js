document.querySelectorAll('.toggle-password').forEach(function (btn) {
  btn.addEventListener('click', function () {
    const input = document.getElementById(this.dataset.target);
    input.type = input.type === 'password' ? 'text' : 'password';
  });
});

document.getElementById('registroForm').addEventListener('submit', function (e) {
  e.preventDefault();
  window.location.href = 'Home.html';
});
