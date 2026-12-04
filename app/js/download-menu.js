(() => {
  const menu = document.querySelector('.download');
  if (!menu) return;

  document.addEventListener('click', (event) => {
    if (!menu.contains(event.target)) menu.open = false;
  });

  menu.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu.open) {
      menu.open = false;
      menu.querySelector('summary').focus();
    }
  });

  menu.addEventListener('click', (event) => {
    if (event.target.closest('a')) menu.open = false;
  });
})();
