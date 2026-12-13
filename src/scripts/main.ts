/** Tương tác: header khi cuộn, menu mobile, đánh dấu trang hiện tại, reveal khi cuộn.
 *  Website dùng chuyển trang mượt (Astro ClientRouter): phần khởi tạo theo trang chạy lại ở mỗi 'astro:page-load'. */

// ---------- Chạy một lần (header & menu được giữ nguyên giữa các trang) ----------
const header = document.querySelector<HTMLElement>('[data-header]');
const onScroll = () => header?.classList.toggle('is-scrolled', window.scrollY > 8);
window.addEventListener('scroll', onScroll, { passive: true });

const menu = document.querySelector<HTMLElement>('[data-menu]');
const openBtn = document.querySelector<HTMLButtonElement>('[data-menu-open]');
const closeBtn = document.querySelector<HTMLButtonElement>('[data-menu-close]');

function setMenu(open: boolean, restoreFocus = true) {
  if (!menu || !openBtn) return;
  menu.hidden = !open;
  openBtn.setAttribute('aria-expanded', String(open));
  document.body.style.overflow = open ? 'hidden' : '';
  if (restoreFocus) (open ? closeBtn : openBtn)?.focus();
}
openBtn?.addEventListener('click', () => setMenu(true));
closeBtn?.addEventListener('click', () => setMenu(false));
menu?.querySelectorAll('[data-menu-link]').forEach((a) => a.addEventListener('click', () => setMenu(false, false)));
document.addEventListener('keydown', (e) => {
  if (!menu || menu.hidden) return;
  if (e.key === 'Escape') setMenu(false);
  if (e.key === 'Tab') {
    const items = menu.querySelectorAll<HTMLElement>('a[href], button:not([aria-disabled="true"])');
    const first = items[0], last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
});
window.matchMedia('(min-width: 768px)').addEventListener('change', (m) => m.matches && setMenu(false, false));

// Nút bị vô hiệu (CV chưa có, toggle dark mode chưa bật)
document.addEventListener('click', (e) => {
  const el = (e.target as HTMLElement).closest('[aria-disabled="true"]');
  if (el) e.preventDefault();
});

// ---------- Chạy mỗi khi vào trang ----------
function markCurrentPage() {
  const path = location.pathname.replace(/\/?$/, '/');
  document.querySelectorAll<HTMLAnchorElement>('[data-nav-link]').forEach((a) => {
    const href = new URL(a.href).pathname.replace(/\/?$/, '/');
    const home = import.meta.env.BASE_URL.replace(/\/?$/, '/');
    const current = href === home ? path === home : path.startsWith(href);
    if (current) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  });
}

function initReveal() {
  const els = document.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-visible)');
  if (!('IntersectionObserver' in window)) { els.forEach((el) => el.classList.add('is-visible')); return; }
  const io = new IntersectionObserver(
    (entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add('is-visible'); io.unobserve(en.target); }
    }),
    { rootMargin: '0px 0px -10% 0px', threshold: 0.1 },
  );
  els.forEach((el) => io.observe(el));
}

document.addEventListener('astro:page-load', () => {
  onScroll();
  markCurrentPage();
  initReveal();
});
