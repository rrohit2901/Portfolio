
// script.js

window.addEventListener('scroll', reveal);

function reveal() {
  const reveals = document.querySelectorAll('section');
  for (let r of reveals) {
    const windowHeight = window.innerHeight;
    const revealTop = r.getBoundingClientRect().top;
    const revealPoint = 150;

    if (revealTop < windowHeight - revealPoint) {
      r.classList.add('active');
    } else {
      r.classList.remove('active');
    }
  }
}