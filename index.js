const display = document.getElementById('display');
const buttons = document.querySelectorAll('.btn');
const equals = document.querySelector('.equals');
const clear = document.querySelector('.clear');

buttons.forEach(button => {
  if (!button.classList.contains('equals') && !button.classList.contains('clear')) {
    button.addEventListener('click', () => {
      display.value += button.getAttribute('data-value');
    });
  }
});

equals.addEventListener('click', () => {
  try {
    display.value = eval(display.value);
  } catch {
    display.value = 'Fehler';
  }
});

clear.addEventListener('click', () => {
  display.value = '';
});
