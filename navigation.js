const menuButton = document.querySelector('.menu-button');
const navigation = document.querySelector('#navigation');
const mobile = window.matchMedia('(max-width: 760px)');
const sectionLinks = navigation.querySelectorAll('a[href^="#"]');

function setMenuOpen(open) {
    menuButton.setAttribute('aria-expanded', String(open));
    navigation.hidden = mobile.matches && !open;
}

function syncMenu() {
    menuButton.hidden = !mobile.matches;
    setMenuOpen(false);
}

function markCurrentLink() {
    const current = window.location.hash;
    sectionLinks.forEach(link => {
        if (link.hash === current || (link === sectionLinks[0] && (!current || current === '#top'))) {
            link.setAttribute('aria-current', 'location');
        } else {
            link.removeAttribute('aria-current');
        }
    });
}

menuButton.addEventListener('click', () => {
    setMenuOpen(menuButton.getAttribute('aria-expanded') === 'false');
});

navigation.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (!link || !mobile.matches) return;
    if (link.hash) {
        const section = document.getElementById(link.hash.slice(1));
        section.setAttribute('tabindex', '-1');
        section.focus({ preventScroll: true });
    }
    setMenuOpen(false);
});

document.querySelector('.site-header').addEventListener('keydown', event => {
    if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
        setMenuOpen(false);
        menuButton.focus();
    }
});

mobile.addEventListener('change', syncMenu);
window.addEventListener('hashchange', markCurrentLink);
syncMenu();
markCurrentLink();
