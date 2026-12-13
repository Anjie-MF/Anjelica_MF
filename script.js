var hamburger = document.querySelector('.hamburger');
var hamburgerLinks = document.querySelector('.hamburger-links');

hamburger.addEventListener('click', function () {
    hamburgerLinks.classList.toggle('active');
});