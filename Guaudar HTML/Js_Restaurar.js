const inputs = document.querySelectorAll('.code-inputs input');

inputs.forEach(function (input, index) {
  input.addEventListener('input', function () {
    this.value = this.value.replace(/[^0-9]/g, '');
    if (this.value && index < inputs.length - 1) {
      inputs[index + 1].focus();
    }
  });

  input.addEventListener('keydown', function (e) {
    if (e.key === 'Backspace' && !this.value && index > 0) {
      inputs[index - 1].focus();
    }
  });
});

document.getElementById('btnVerificar').addEventListener('click', function () {
  const code = Array.from(inputs).map(function (i) { return i.value; }).join('');
  if (code.length === 6) {
    window.location.href = 'Log In.html';
  }
});

document.getElementById('btnReenviar').addEventListener('click', function () {
  inputs.forEach(function (i) { i.value = ''; });
  inputs[0].focus();
});
