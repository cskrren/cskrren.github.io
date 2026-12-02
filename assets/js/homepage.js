(function () {
  'use strict';
  var topButton = document.createElement('button');
  topButton.className = 'back-to-top';
  topButton.type = 'button';
  topButton.textContent = '↑';
  topButton.setAttribute('aria-label', 'Back to top');
  topButton.hidden = true;
  document.body.appendChild(topButton);
  topButton.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  });
  var links = Array.from(document.querySelectorAll('.greedy-nav a[href*="#"]'));
  var sections = links.map(function (link) {
    return { link: link, target: document.getElementById(decodeURIComponent(link.hash.slice(1))) };
  }).filter(function (item) { return item.target; });
  var scheduled = false;
  function update() {
    scheduled = false;
    topButton.hidden = window.scrollY < 600;
    var active = sections[0];
    sections.forEach(function (item) { if (item.target.getBoundingClientRect().top < 160) active = item; });
    sections.forEach(function (item) {
      if (item === active) item.link.setAttribute('aria-current', 'location');
      else item.link.removeAttribute('aria-current');
    });
  }
  window.addEventListener('scroll', function () {
    if (!scheduled) { scheduled = true; window.requestAnimationFrame(update); }
  }, { passive: true });
  update();
}());
