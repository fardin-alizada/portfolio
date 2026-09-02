document.addEventListener('DOMContentLoaded', () => {
  // Dynamic Active Navigation Item on Scroll
  const sections = document.querySelectorAll('section');
  const navItems = document.querySelectorAll('.nav-item');

  window.addEventListener('scroll', () => {
    let currentSection = '';

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      if (window.scrollY >= sectionTop - 180) {
        currentSection = section.getAttribute('id');
      }
    });

    navItems.forEach((item) => {
      item.classList.remove('active');
      if (item.getAttribute('href') === `#${currentSection}`) {
        item.classList.add('active');
      }
    });
  });

  // Mobile Menu Toggle
  const menuButton = document.getElementById('menuButton');
  const mobileDrawer = document.getElementById('mobileDrawer');

  if (menuButton && mobileDrawer) {
    menuButton.addEventListener('click', () => {
      mobileDrawer.classList.toggle('active');
    });

    // Close mobile drawer when clicking a link
    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileDrawer.classList.remove('active');
      });
    });
  }
});