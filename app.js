// Registro del Service Worker
if ('serviceWorker' in navigator) {
  addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js');
  });
}

const VERSION = '1.0.0';
document.getElementById('version').textContent = VERSION;

// Ejemplo simple de almacenamiento local
const noteInput = document.getElementById('note');
const savedEl = document.getElementById('saved');
const saveBtn = document.getElementById('save');
const clearBtn = document.getElementById('clear');

function renderSaved() {
  const value = localStorage.getItem('nota') || '';
  noteInput.value = value;
  savedEl.textContent = value ? 'Guardado: ' + value : 'Sin notas guardadas';
  savedEl.classList.remove('hidden');
}
renderSaved();

saveBtn.addEventListener('click', () => {
  localStorage.setItem('nota', noteInput.value);
  renderSaved();
});

clearBtn.addEventListener('click', () => {
  localStorage.removeItem('nota');
  renderSaved();
});
