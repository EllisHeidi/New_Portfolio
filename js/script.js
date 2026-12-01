const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle?.addEventListener('click', () => {
  const isOpen = navbar.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
});

navLinks?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navbar.classList.remove('open');
    navToggle?.setAttribute('aria-expanded', 'false');
  });
});

const sections = document.querySelectorAll('section[id]');
const links = document.querySelectorAll('.nav-links a');

// Only same-page anchor navigation (index.html) has more than one
// section[id] to spy on; subpages keep whichever link is marked
// active in the HTML instead of trying to recompute it from scroll.
if (sections.length > 1) {
  const setActiveLink = () => {
    let currentId = sections[0]?.id;
    const scrollPos = window.scrollY + 140;

    sections.forEach((section) => {
      if (section.offsetTop <= scrollPos) currentId = section.id;
    });

    links.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
    });
  };

  window.addEventListener('scroll', setActiveLink, { passive: true });
  setActiveLink();
}

document.querySelectorAll('.project-card').forEach((card) => {
  const link = card.querySelector('.project-card-link');
  if (!link) return;
  card.classList.add('has-link');
  card.addEventListener('click', (e) => {
    if (e.target.closest('a, button')) return;
    window.location.href = link.href;
  });
});

// Live "time in role" for ongoing roles: <span class="exp-duration" data-start="YYYY-MM-DD">
(function () {
  function formatDuration(start, end) {
    var total = (end.getFullYear() - start.getFullYear()) * 12 + (end.getMonth() - start.getMonth());
    total = Math.max(total, 0) + 1; // count both the start and current month, like the other roles (e.g. Jun–Jul = 2 mos)
    var y = Math.floor(total / 12);
    var m = total % 12;
    var parts = [];
    if (y > 0) parts.push(y + (y === 1 ? ' yr' : ' yrs'));
    if (m > 0 || parts.length === 0) parts.push(m + (m === 1 ? ' mo' : ' mos'));
    return parts.join(' ');
  }

  document.querySelectorAll('.exp-duration[data-start]').forEach(function (el) {
    var start = new Date(el.dataset.start);
    if (isNaN(start)) return;
    el.textContent = formatDuration(start, new Date());
  });
})();
