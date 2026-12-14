
/* ENTER PORTFOLIO WITH 3D CUBE LOADING SCREEN */
function enterPortfolio() {
  document.getElementById('welcome-page').style.display = 'none';
  document.getElementById('loading-screen').style.display = 'flex';

  setTimeout(() => {
    document.getElementById('loading-screen').style.display = 'none';
    document.getElementById('portfolio-page').style.display = 'block';
  }, 1800);
}

/* TOGGLE / HIDE / SHOW SIDEBAR */
function setNavbarState(isOpen) {
  const nav = document.getElementById('sidebar-nav');
  const container = document.getElementById('portfolio-container');
  const backdrop = document.getElementById('nav-backdrop');
  const icon = document.getElementById('nav-toggle-icon');

  if (isOpen) {
    nav.classList.remove('collapsed');

    if (icon) icon.textContent = '✕';

    if (window.innerWidth > 768) {
      container.classList.add('sidebar-open');
      backdrop.classList.remove('active');
    } else {
      container.classList.remove('sidebar-open');
      backdrop.classList.add('active');
    }

  } else {
    nav.classList.add('collapsed');
    container.classList.remove('sidebar-open');
    backdrop.classList.remove('active');

    if (icon) icon.textContent = '☰';
  }
}

function toggleNavbar() {
  const nav = document.getElementById('sidebar-nav');
  const isCurrentlyCollapsed = nav.classList.contains('collapsed');
  setNavbarState(isCurrentlyCollapsed);
}

function closeNavbar() {
  setNavbarState(false);
}

/* NAVIGATION */
function showSection(sectionId, clickedElement) {
  if (clickedElement) {
    clickedElement.blur();
  }

  const allSections = document.querySelectorAll('.tab-content');

  allSections.forEach(section => {
    section.classList.remove('active');
  });

  const allLinks = document.querySelectorAll('.nav-link');

  allLinks.forEach(link => {
    link.classList.remove('active');
  });

  document.getElementById(sectionId).classList.add('active');

  if (clickedElement) {
    clickedElement.classList.add('active');
  }

  /* Kusang isara ang sidebar pagkatapos pumili sa mobile */
  if (window.innerWidth <= 768) {
    closeNavbar();
  }
}

/* DARK / LIGHT MODE */
function toggleTheme() {
  const isDark = document.getElementById('theme-toggle').checked;

  if (isDark) {
    document.body.classList.remove('light-mode');
  } else {
    document.body.classList.add('light-mode');
  }
}

/* SIMULAN ANG PORTFOLIO NA NAKATAGO ANG SIDEBAR */
window.addEventListener('DOMContentLoaded', () => {
  setNavbarState(false);
});
