// Home page behaviour. The page is fully readable without this script;
// the script adds motion. It respects "reduce motion".

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const root = document.documentElement;

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const smooth = (a: number, b: number, x: number) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};
const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));

// ---------- 1. Letter-by-letter blur-to-sharp headlines ----------
document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
  const text = el.textContent?.trim() ?? '';
  el.setAttribute('aria-label', text);
  el.textContent = '';
  let i = 0;
  const words = text.split(' ');
  words.forEach((word, wi) => {
    const w = document.createElement('span');
    w.className = 'word';
    w.setAttribute('aria-hidden', 'true');
    [...word].forEach((ch) => {
      const c = document.createElement('span');
      c.className = 'ch';
      c.style.setProperty('--i', String(i++));
      c.textContent = ch;
      w.append(c);
    });
    el.append(w);
    if (wi < words.length - 1) el.append(' ');
  });
  el.classList.add('reveal');
});
const revealObserver = new IntersectionObserver(
  (entries) =>
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        revealObserver.unobserve(e.target);
      }
    }),
  { threshold: 0.35 },
);
document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

// ---------- 2. Scroll-driven stage ----------
// Scenes in order: 0 hero, 1 ceremonies, 2 metrics, 3 backlog.
// Layers: loop (scenes 0-1), flow (scene 2), cards (scene 3).
const scenes = [...document.querySelectorAll<HTMLElement>('.scene')];
const ring = document.getElementById('ring');
const loop = document.getElementById('layer-loop');
const flow = document.getElementById('layer-flow');
const cardsLayer = document.getElementById('layer-cards');
const cardEls = [...document.querySelectorAll<SVGGElement>('#layer-cards .card')];
const TINTS = ['#0e1311', '#101a1c', '#18130d', '#101a13'].map(hex);

const weight = (p: number, i: number) => Math.max(0, 1 - Math.abs(p - i));

function update() {
  if (!scenes.length) return;
  const vh = innerHeight;
  const mid = vh * 0.5;
  let p = 0;
  scenes.forEach((s, i) => {
    const r = s.getBoundingClientRect();
    if (r.top <= mid) {
      const t = clamp((mid - r.top) / Math.max(1, r.height), 0, 1);
      // hold each scene for its first half, then ease into the next
      p = i + (i < scenes.length - 1 ? smooth(0.55, 0.95, t) : 0);
    }
  });

  const loopW = clamp(weight(p, 0) + weight(p, 1), 0, 1);
  const flowW = weight(p, 2);
  const cardsW = weight(p, 3);

  if (loop) loop.style.opacity = String(loopW);
  if (ring) ring.style.transform = `rotate(${(p * 70).toFixed(1)}deg) scale(${(1 + 0.12 * smooth(0, 1, p)).toFixed(3)})`;
  if (flow) {
    flow.style.opacity = String(flowW);
    flow.style.transform = `translateY(${((1 - flowW) * 50).toFixed(1)}px) scaleY(${(0.6 + 0.4 * flowW).toFixed(3)})`;
  }
  if (cardsLayer) cardsLayer.style.opacity = String(cardsW);
  const spread = 1 - cardsW;
  cardEls.forEach((c, i) => {
    const k = i - 1.5;
    c.style.transform = `translate(${(k * spread * 70).toFixed(1)}px, ${(spread * 40 - i * 6 * cardsW).toFixed(1)}px) rotate(${(k * (2.5 + spread * 14)).toFixed(2)}deg)`;
  });

  // background tint changes from scene to scene
  const i0 = Math.min(TINTS.length - 1, Math.floor(p));
  const i1 = Math.min(TINTS.length - 1, i0 + 1);
  const f = p - i0;
  const rgb = TINTS[i0].map((v, k) => Math.round(v + (TINTS[i1][k] - v) * f));
  root.style.setProperty('--stage-bg', `rgb(${rgb.join(',')})`);
}

if (!reduce) {
  let queued = false;
  const schedule = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      update();
    });
  };
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', schedule);
  update();
} else {
  // Reduced motion: keep a calm, static stage
  root.style.setProperty('--stage-bg', '#0e1311');
}

// ---------- 3. Gallery: highlight the frame in the dashed center ----------
const gallery = document.querySelector<HTMLElement>('.gallery');
if (gallery) {
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => e.target.classList.toggle('active', e.isIntersecting)),
    { root: gallery, threshold: 0.7 },
  );
  [...gallery.children].forEach((c) => io.observe(c));
}

// ---------- 3b. YouTube: load the player only when the visitor clicks play ----------
document.querySelectorAll<HTMLButtonElement>('.video-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const id = btn.dataset.video;
    if (!id) return;
    const frame = document.createElement('div');
    frame.className = 'video-frame';
    const iframe = document.createElement('iframe');
    iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0`;
    iframe.title = btn.dataset.title ?? 'YouTube video';
    iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    iframe.allowFullscreen = true;
    frame.append(iframe);
    btn.replaceWith(frame);
    iframe.focus();
  });
});

// ---------- 4. Little's Law widget ----------
const wip = document.getElementById('wip') as HTMLInputElement | null;
if (wip) {
  const THROUGHPUT = 2; // items finished per week
  const n = document.getElementById('wip-n');
  const ct = document.getElementById('wip-ct');
  const dots = document.getElementById('wip-dots');
  const render = () => {
    const w = Number(wip.value);
    if (n) n.textContent = String(w);
    if (ct) ct.textContent = `${(w / THROUGHPUT).toFixed(1)} weeks`;
    if (dots) dots.innerHTML = '<i></i>'.repeat(w);
  };
  wip.addEventListener('input', render);
  render();
}
