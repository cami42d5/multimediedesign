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
    if (mobile.matches && navigation.contains(document.activeElement)) {
        menuButton.focus();
    }
    setMenuOpen(false);
}

function markCurrentLink() {
    const current = window.location.hash;
    const active = !current || current === '#top'
        ? sectionLinks[0]
        : [...sectionLinks].find(link => link.hash === current);
    if (!active) return;

    navigation.querySelector('[aria-current]')?.removeAttribute('aria-current');
    active.setAttribute('aria-current', 'location');
}

menuButton.addEventListener('click', () => {
    setMenuOpen(menuButton.getAttribute('aria-expanded') === 'false');
});

navigation.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (!link || !mobile.matches) return;
    if (link.hash) {
        document.getElementById(link.hash.slice(1))?.focus({ preventScroll: true });
    } else {
        menuButton.focus();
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
