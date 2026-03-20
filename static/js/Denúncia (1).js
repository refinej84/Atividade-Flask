document.addEventListener("DOMContentLoaded", () => {
  const menuBtn = document.querySelector('.menu');
  const nav = document.querySelector('.menu-nav');

  menuBtn.addEventListener('click', () => {
    nav.classList.toggle('ativo');
  });
});
