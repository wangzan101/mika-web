import { fetchGitHub, formatMB, formatStars, type GitHubData } from '../lib/github';

const $$ = <T extends Element = HTMLElement>(s: string, root: ParentNode = document) => Array.from(root.querySelectorAll<T>(s)) as T[];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const CACHE = 'mika-gh-v2';
const TTL = 30 * 60 * 1000;

/** 视频进入视口才加载并播放，离开就暂停。带 data-eager 的首屏视频立即加载。 */
function initVideos() {
  const load = (v: HTMLVideoElement) => {
    if (!v.src && v.dataset.src) { v.src = v.dataset.src; v.preload = 'auto'; }
  };
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      const v = e.target as HTMLVideoElement;
      if (e.isIntersecting && !v.closest('.cap-shot:not(.on)')) {
        load(v);
        if (!reduce) v.play().catch(() => {});
      } else v.pause();
    }
  }, { rootMargin: '200px 0px' });
  for (const v of $$<HTMLVideoElement>('video.media')) {
    if (v.dataset.eager !== undefined) load(v);
    io.observe(v);
  }
}

/** 桌面端能力区：按滚动进度点亮第 i 项，手机里换成对应录屏。 */
function initCaps() {
  const track = document.querySelector<HTMLElement>('[data-caps]');
  if (!track) return;
  const items = $$('[data-cap]', track);
  const shots = $$('[data-cap-shot]', track);
  const count = track.querySelector<HTMLElement>('[data-caps-count]');
  const n = items.length;
  let cur = 0;

  const show = (i: number) => {
    if (i === cur) return;
    cur = i;
    items.forEach((el, k) => el.classList.toggle('on', k === i));
    shots.forEach((el, k) => {
      el.classList.toggle('on', k === i);
      const v = el.querySelector('video');
      if (!v) return;
      if (k === i) {
        if (!v.src && v.dataset.src) v.src = v.dataset.src;
        v.currentTime = 0;
        if (!reduce) v.play().catch(() => {});
      } else v.pause();
    });
    if (count) count.textContent = String(i + 1).padStart(2, '0');
  };

  const onScroll = () => {
    const r = track.getBoundingClientRect();
    const span = r.height - innerHeight;
    if (span <= 0) return;
    const p = Math.min(0.999, Math.max(0, -r.top / span));
    show(Math.floor(p * n));
  };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);
  onScroll();

  for (const b of $$<HTMLButtonElement>('[data-cap-go]', track)) {
    b.addEventListener('click', () => {
      const i = Number(b.dataset.capGo);
      const span = track.offsetHeight - innerHeight;
      const top = track.getBoundingClientRect().top + scrollY + span * ((i + 0.5) / n);
      scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' });
    });
  }
}

function renderGitHub(g: GitHubData) {
  const set = (k: string, v: string) => $$(`[data-gh="${k}"]`).forEach((el) => { el.textContent = v; });
  const href = (k: string, u?: string) => u && $$<HTMLAnchorElement>(`[data-gh-href="${k}"]`).forEach((a) => { a.href = u; });
  const show = (k: string, on: boolean) => $$(`[data-gh-show="${k}"]`).forEach((el) => { el.hidden = !on; });
  if (typeof g.stars === 'number') set('stars', formatStars(g.stars));
  if (g.tag) { set('tag', g.tag); show('tag', true); }
  href('release', g.releaseUrl);
  if (g.apk) { href('apk', g.apk.url); set('apkSize', formatMB(g.apk.size)); }
  if (g.apkArm) { href('apkArm', g.apkArm.url); set('apkArmSize', formatMB(g.apkArm.size)); show('apkArm', true); }
}

/** 构建时的数据已经在页面里；这里用缓存或实时请求刷新一次。请求失败时页面保持原样（下载按钮指向 releases/latest）。 */
async function initGitHub() {
  let cached: { t: number; data: GitHubData } | null = null;
  try { cached = JSON.parse(localStorage.getItem(CACHE) || 'null'); } catch {}
  if (cached?.data) renderGitHub(cached.data);
  if (cached && Date.now() - cached.t < TTL) return;
  const data = await fetchGitHub().catch(() => ({} as GitHubData));
  if (data.stars === undefined && !data.apk) return;
  renderGitHub(data);
  try { localStorage.setItem(CACHE, JSON.stringify({ t: Date.now(), data })); } catch {}
}

function initCopy() {
  for (const b of $$<HTMLButtonElement>('[data-copy]')) {
    b.addEventListener('click', async () => {
      const text = b.parentElement?.querySelector('[data-copy-src]')?.textContent ?? '';
      try { await navigator.clipboard.writeText(text); } catch { return; }
      const label = b.textContent;
      b.textContent = b.dataset.labelDone ?? label;
      setTimeout(() => { b.textContent = label; }, 1600);
    });
  }
}

/** 手机端：滚过首屏后底部出现下载条，滚到下载区时收起。 */
function initMobileBar() {
  const bar = document.querySelector<HTMLElement>('.mobile-bar');
  const hero = document.querySelector('.hero');
  const get = document.querySelector('#get');
  if (!bar || !hero || !get) return;
  let pastHero = false, atGet = false;
  const update = () => { bar.hidden = false; bar.classList.toggle('show', pastHero && !atGet); };
  new IntersectionObserver(([e]) => { pastHero = !e.isIntersecting; update(); }).observe(hero);
  new IntersectionObserver(([e]) => { atGet = e.isIntersecting; update(); }).observe(get);
}

function initLang() {
  for (const a of $$<HTMLAnchorElement>('[data-lang-switch]')) {
    a.addEventListener('click', () => { try { localStorage.setItem('mika-lang', a.dataset.langSwitch!); } catch {} });
  }
}

/** 区块进入视口时淡入上移。 */
function initReveal() {
  const els = $$('.sec-head, .glass, .wall-item, .film-frame, .cap-card');
  if (reduce) return;
  els.forEach((el) => el.classList.add('reveal'));
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }, { rootMargin: '0px 0px -8% 0px' });
  els.forEach((el) => io.observe(el));
}

export function init() {
  initVideos();
  initCaps();
  initCopy();
  initMobileBar();
  initLang();
  initReveal();
  initGitHub();
}
