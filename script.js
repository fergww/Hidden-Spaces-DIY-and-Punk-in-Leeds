// selects all the decade buttons for dropdown
const decadeButtons = document.querySelectorAll('.decade-btn');

// loops through each button checking for clicks
decadeButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const parentBox = button.parentElement;

    parentBox.classList.toggle('active');

    const isOpen = parentBox.classList.contains('active');
    button.setAttribute('aria-expanded', isOpen);
  });
});

// =========================================
// HAMBURGER NAVIGATION MENU
// =========================================
const burgerBtn = document.getElementById('burgerBtn');
const navDrawer = document.getElementById('navDrawer');
const navOverlay = document.getElementById('navOverlay');

if (burgerBtn && navDrawer && navOverlay) {
  const toggleMenu = () => {
    const isOpen = navDrawer.classList.toggle('open');
    burgerBtn.classList.toggle('open');
    navOverlay.classList.toggle('open');
    burgerBtn.setAttribute('aria-expanded', isOpen);
  };

  const closeMenu = () => {
    navDrawer.classList.remove('open');
    burgerBtn.classList.remove('open');
    navOverlay.classList.remove('open');
    burgerBtn.setAttribute('aria-expanded', 'false');
  };

  burgerBtn.addEventListener('click', toggleMenu);
  navOverlay.addEventListener('click', closeMenu);

  // Close menu if the user presses the Escape key
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && navDrawer.classList.contains('open')) {
      closeMenu();
    }
  });
}