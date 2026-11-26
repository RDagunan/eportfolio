const navigation = document.querySelector('.nav-links');
const links = [...navigation.querySelectorAll('a')];
const sections = links.map(link => document.querySelector(link.hash));
const hero = document.querySelector('#hero');

let activeLink;
let updateScheduled = false;

function updateNavigation() {
  updateScheduled = false;
  const readingLine = navigation.getBoundingClientRect().bottom + 36;
  const index = sections.findLastIndex(section => section.getBoundingClientRect().top <= readingLine);
  const atBottom = Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight;
  const nextLink = atBottom && hero.getBoundingClientRect().bottom < 0 ? links.at(-1) : links[index];

  if (nextLink === activeLink) return;

  activeLink?.removeAttribute('aria-current');
  nextLink?.setAttribute('aria-current', 'location');
  activeLink = nextLink;
}

function scheduleUpdate() {
  if (updateScheduled) return;
  updateScheduled = true;
  window.requestAnimationFrame(updateNavigation);
}

window.addEventListener('scroll', scheduleUpdate, { passive: true });
window.addEventListener('resize', scheduleUpdate);
window.addEventListener('pageshow', scheduleUpdate);
document.querySelector('.more-projects').addEventListener('toggle', scheduleUpdate);
updateNavigation();
