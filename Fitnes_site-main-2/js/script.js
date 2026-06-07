const burger = document.getElementById('burger');
const menu = document.querySelector('.header-menu');

burger.addEventListener('click', function() {
    menu.classList.toggle('is-open');
});