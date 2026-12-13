const hamburger = document.querySelector('.hamburger');
const hamburgerLinks = document.querySelector('.hamburger-links');
const arrow = document.querySelector('.arrow');
const arrowLinks = document.querySelector('.arrow-links');


function addToggle(trigger, panel) {
    if (!trigger || !panel) return;

    trigger.addEventListener('click', function () {
        const isOpen = panel.classList.toggle('active');
        trigger.setAttribute('aria-expanded', isOpen);
    });
}

addToggle(hamburger, hamburgerLinks)
addToggle(arrow, arrowLinks);
