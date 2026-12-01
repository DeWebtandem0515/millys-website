/**
 * Milly's — alle interactie in één klein script (geen libraries).
 * - Header: sticky-staat + verbergen bij naar beneden scrollen
 * - Mobiel menu: toegankelijk dialoog (focus-trap, Esc, scroll-lock)
 * - Reveals via IntersectionObserver
 * - Lichte parallax / drift (uit bij reduced motion)
 * - Menukaart: scrollspy voor de categorienavigatie
 */
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Header ---------- */
const header = document.querySelector<HTMLElement>('[data-header]');
let lastY = window.scrollY;
const mbar = document.querySelector<HTMLElement>('[data-mbar]');
function onScrollHeader() {
  const y = window.scrollY;
  mbar?.classList.toggle('is-visible', y > window.innerHeight * 0.6);
  if (!header) return;
  header.classList.toggle('is-scrolled', y > 24);
  const menuOpen = document.documentElement.classList.contains('menu-open');
  header.classList.toggle('is-hidden', !menuOpen && y > 400 && y > lastY + 4);
  if (y < lastY - 4 || y < 400) header.classList.remove('is-hidden');
  lastY = y;
}

/* ---------- Mobiel menu ---------- */
const menu = document.querySelector<HTMLElement>('[data-menu]');
const openBtn = document.querySelector<HTMLButtonElement>('[data-menu-open]');
const closeBtn = document.querySelector<HTMLButtonElement>('[data-menu-close]');

function focusables(root: HTMLElement) {
  return [...root.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')].filter((el) => el.offsetParent !== null);
}
function openMenu() {
  if (!menu || !openBtn) return;
  menu.hidden = false;
  requestAnimationFrame(() => menu.classList.add('is-open'));
  openBtn.setAttribute('aria-expanded', 'true');
  document.documentElement.classList.add('menu-open');
  document.body.style.overflow = 'hidden';
  closeBtn?.focus();
}
function closeMenu() {
  if (!menu || !openBtn || menu.hidden) return;
  menu.classList.remove('is-open');
  menu.hidden = true;
  openBtn.setAttribute('aria-expanded', 'false');
  document.documentElement.classList.remove('menu-open');
  document.body.style.overflow = '';
  openBtn.focus();
}
openBtn?.addEventListener('click', openMenu);
closeBtn?.addEventListener('click', closeMenu);
menu?.addEventListener('click', (e) => {
  if ((e.target as HTMLElement).closest('a')) closeMenu();
});
document.addEventListener('keydown', (e) => {
  if (!menu || menu.hidden) return;
  if (e.key === 'Escape') closeMenu();
  if (e.key === 'Tab') {
    const f = focusables(menu);
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
});
window.matchMedia('(min-width: 900px)').addEventListener('change', (m) => m.matches && closeMenu());

/* ---------- Reveals ---------- */
const revealEls = document.querySelectorAll<HTMLElement>('[data-reveal]');
if (reduced || !('IntersectionObserver' in window)) {
  revealEls.forEach((el) => el.classList.add('is-in'));
} else {
  const io = new IntersectionObserver(
    (entries) => entries.forEach((en) => {
      // Ook onthullen als het element al voorbij is (snelle sprong via ankerlink of scrollbar)
      if (en.isIntersecting || en.boundingClientRect.bottom < 0) { en.target.classList.add('is-in'); io.unobserve(en.target); }
    }),
    { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
  );
  revealEls.forEach((el) => io.observe(el));
}

/* ---------- Parallax & drift ---------- */
const parallax = [...document.querySelectorAll<HTMLElement>('[data-parallax]')];
const drift = [...document.querySelectorAll<HTMLElement>('[data-drift]')];
const rotators = [...document.querySelectorAll<HTMLElement>('[data-rotate]')];
let ticking = false;
function progress(el: Element) {
  const r = el.getBoundingClientRect();
  const vh = window.innerHeight;
  if (r.bottom < -100 || r.top > vh + 100) return null;
  return Math.max(-1, Math.min(1, (r.top + r.height / 2 - vh / 2) / vh));
}
function frame() {
  ticking = false;
  for (const el of parallax) {
    const p = progress(el.parentElement!);
    if (p === null) continue;
    const speed = parseFloat(el.dataset.parallax || '0.08');
    el.style.transform = `translate3d(0, ${(-p * speed * 80).toFixed(2)}%, 0)`;
  }
  for (const el of drift) {
    const p = progress(el);
    if (p === null) continue;
    el.style.transform = `translate3d(0, ${(p * parseFloat(el.dataset.drift || '40')).toFixed(1)}px, 0)`;
  }
  const y = window.scrollY;
  for (const el of rotators) el.style.transform = `rotate(${(y * 0.06).toFixed(2)}deg)`;
}
function onScroll() {
  onScrollHeader();
  if (!reduced && !ticking) { ticking = true; requestAnimationFrame(frame); }
}
window.addEventListener('scroll', onScroll, { passive: true });
window.addEventListener('resize', onScroll, { passive: true });
onScrollHeader();
if (!reduced) frame();

/* ---------- Menukaart: scrollspy ---------- */
const menuNav = document.querySelector<HTMLElement>('[data-menu-nav]');
if (menuNav) {
  const links = [...menuNav.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')];
  const sections = links.map((a) => document.querySelector<HTMLElement>(a.hash)).filter(Boolean) as HTMLElement[];
  const setActive = (id: string) => {
    links.forEach((a) => {
      const on = a.hash === `#${id}`;
      a.classList.toggle('is-active', on);
      if (on) {
        a.setAttribute('aria-current', 'true');
        const track = a.parentElement?.parentElement;
        if (track && track.scrollWidth > track.clientWidth) {
          track.scrollTo({ left: a.offsetLeft - track.clientWidth / 2 + a.offsetWidth / 2, behavior: reduced ? 'auto' : 'smooth' });
        }
      } else a.removeAttribute('aria-current');
    });
  };
  const spy = new IntersectionObserver(
    (entries) => {
      const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (visible[0]) setActive(visible[0].target.id);
    },
    { rootMargin: '-35% 0px -55% 0px' },
  );
  sections.forEach((s) => spy.observe(s));
}
