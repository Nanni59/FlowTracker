// ui.js
// Shared redesign pieces: the icon set and the liquid-glass "jelly" spring for .lg buttons.
// Loaded before app.js; exposes window.FT_ICONS.
(() => {
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
const I = {
  flow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="9" width="6" height="6" rx="3"/><rect x="15" y="3" width="6" height="5" rx="2.5"/><rect x="15" y="16" width="6" height="5" rx="2.5"/><path d="M9 12h3M12 5.5V18.5M12 5.5h3M12 18.5h3"/></svg>',
  all: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/></svg>',
  progress: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  done: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="12" fill="currentColor"/><path d="m7 12.4 3.4 3.4 6.6-7.6" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  doneOutline: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="m8.25 12.3 2.55 2.55 4.95-5.7" stroke-width="2.5"/></svg>',
  // The tick inside every filled circle (steps, swatches): same geometry as `done`, drawn edge to edge of its circle
  circleTick: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="m7 12.4 3.4 3.4 6.6-7.6" pathLength="1"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.75" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 5 5 9-10" pathLength="1"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
  side: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M9 4v16"/></svg>',
  more: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="19" cy="12" r="1.8"/></svg>',
  import: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>',
  file: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/></svg>',
  fileUp: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M12 18v-6M9.5 14.5 12 12l2.5 2.5"/></svg>',
  export: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 15V4M7 9l5-5 5 5M5 20h14"/></svg>',
  back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18 9 12l6-6"/></svg>',
  prev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18 9 12l6-6"/></svg>',
  next: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>',
  chev: '<svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>',
  list: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1" fill="currentColor"/><circle cx="4.5" cy="12" r="1" fill="currentColor"/><circle cx="4.5" cy="18" r="1" fill="currentColor"/></svg>',
  map: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="3" width="8" height="5" rx="2.5"/><rect x="2" y="16" width="8" height="5" rx="2.5"/><rect x="14" y="16" width="8" height="5" rx="2.5"/><path d="M12 8v4M6 16v-2a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v2"/></svg>',
  eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
  eyeOff: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.6 5.1A10.6 10.6 0 0 1 12 5c6.4 0 10 7 10 7a17.6 17.6 0 0 1-2.2 3.2M6.6 6.6A17.4 17.4 0 0 0 2 12s3.6 7 10 7a9.7 9.7 0 0 0 5.4-1.6M3 3l18 18M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg>',
  collapseAll: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="4" y="4" width="16" height="6" rx="3"/><rect x="4" y="14" width="16" height="6" rx="3"/></svg>',
  expandAll: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="4" y="2.5" width="16" height="5" rx="2.5"/><rect x="4" y="9.5" width="16" height="5" rx="2.5"/><rect x="4" y="16.5" width="16" height="5" rx="2.5"/></svg>',
  // Apple Intelligence glyph (from the supplied Apple_Intelligence.svg; the gradient tile is dropped and it takes the text colour like the other icons)
  sparkle: '<svg viewBox="22 20 245 245" fill="currentColor" stroke="currentColor" stroke-width="5" stroke-linejoin="round"><path d="M220.697 136.77L225.464 131.942L220.697 136.77ZM216.621 118.913L210.232 116.631L216.621 118.913ZM209.743 184.763L207.543 178.344L209.743 184.763ZM79.8834 184.763L77.6836 191.182L79.8834 184.763ZM91.3031 199.083L84.5559 199.799L91.3031 199.083ZM68.9293 136.77L64.1624 131.942L68.9293 136.77ZM185.929 80.4262L185.126 73.6888L185.929 80.4262ZM200.799 78.6538L199.996 71.9164L200.799 78.6538ZM231.354 147.291L236.121 142.462L236.121 142.462L231.354 147.291ZM223.909 179.908L226.109 186.327L223.909 179.908ZM196.742 213.975L203.489 214.691L196.742 213.975ZM166.6 228.491L162.953 234.212L166.6 228.491ZM65.7168 179.908L63.517 186.327L65.7168 179.908ZM58.2721 147.291L53.5053 142.463L58.2721 147.291ZM67.968 104.811L61.5782 107.093L67.968 104.811ZM155.773 63.3211L163.659 76.0522L175.195 68.9064L167.309 56.1753L155.773 63.3211ZM215.93 141.599L226.587 152.12L236.121 142.462L225.464 131.942L215.93 141.599ZM221.71 173.489L207.543 178.344L211.943 191.182L226.109 186.327L221.71 173.489ZM132.008 214.72L119.38 222.769L126.673 234.212L139.302 226.164L132.008 214.72ZM99.6313 213.258L98.0503 198.367L84.5559 199.799L86.1368 214.691L99.6313 213.258ZM79.3947 116.631L74.3579 102.528L61.5782 107.093L66.615 121.196L79.3947 116.631ZM88.0243 85.3913L102.895 87.1637L104.501 73.6888L89.6304 71.9164L88.0243 85.3913ZM186.732 87.1637L201.602 85.3913L199.996 71.9164L185.126 73.6888L186.732 87.1637ZM215.268 102.528L210.232 116.631L223.011 121.196L228.048 107.093L215.268 102.528ZM191.576 198.367L189.995 213.258L203.489 214.691L205.07 199.799L191.576 198.367ZM170.246 222.769L157.618 214.72L150.324 226.164L162.953 234.212L170.246 222.769ZM82.0831 178.344L67.9165 173.489L63.517 186.327L77.6836 191.182L82.0831 178.344ZM63.039 152.12L73.6961 141.599L64.1624 131.942L53.5053 142.463L63.039 152.12ZM125.968 76.0522L133.853 63.3211L122.317 56.1753L114.431 68.9064L125.968 76.0522ZM163.659 76.0522C178.426 99.8934 195.973 121.896 215.93 141.599L225.464 131.942C206.271 112.994 189.397 91.8342 175.195 68.9064L163.659 76.0522ZM210.232 116.631C200.799 143.042 194.537 170.479 191.576 198.367L205.07 199.799C207.918 172.98 213.94 146.594 223.011 121.196L210.232 116.631ZM207.543 178.344C181.014 187.436 155.658 199.647 132.008 214.72L139.302 226.164C162.045 211.668 186.43 199.925 211.943 191.182L207.543 178.344ZM157.618 214.72C133.968 199.647 108.613 187.436 82.0831 178.344L77.6836 191.182C103.197 199.925 127.581 211.668 150.324 226.164L157.618 214.72ZM98.0503 198.367C95.0896 170.479 88.8272 143.042 79.3947 116.631L66.615 121.196C75.6862 146.594 81.7086 172.98 84.5559 199.799L98.0503 198.367ZM73.6961 141.599C93.6535 121.896 111.2 99.8934 125.968 76.0522L114.431 68.9064C100.23 91.8342 83.3551 112.994 64.1624 131.942L73.6961 141.599ZM102.895 87.1637C130.742 90.4828 158.885 90.4828 186.732 87.1637L185.126 73.6888C158.345 76.8807 131.281 76.8807 104.501 73.6888L102.895 87.1637ZM201.602 85.3913C211.107 84.2584 218.488 93.5138 215.268 102.528L228.048 107.093C234.657 88.589 219.506 69.5909 199.996 71.9164L201.602 85.3913ZM226.587 152.12C233.399 158.845 230.765 170.386 221.71 173.489L226.109 186.327C244.696 179.957 250.104 156.266 236.121 142.462L226.587 152.12ZM189.995 213.258C188.984 222.777 178.319 227.914 170.246 222.769L162.953 234.212C179.522 244.773 201.415 234.23 203.489 214.691L189.995 213.258ZM119.38 222.769C111.308 227.914 100.642 222.777 99.6313 213.258L86.1368 214.691C88.2111 234.23 110.104 244.773 126.673 234.212L119.38 222.769ZM67.9165 173.489C58.8612 170.386 56.227 158.845 63.039 152.12L53.5053 142.463C39.5227 156.266 44.9299 179.957 63.517 186.327L67.9165 173.489ZM74.3579 102.528C71.1383 93.5138 78.5193 84.2584 88.0243 85.3913L89.6304 71.9164C70.1201 69.5909 54.9696 88.589 61.5782 107.093L74.3579 102.528ZM167.309 56.1753C156.963 39.4716 132.663 39.4716 122.317 56.1753L133.853 63.3211C138.894 55.1834 150.732 55.1834 155.773 63.3211L167.309 56.1753Z"/></svg>',
  addPhase: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="3" width="18" height="18" rx="5"/><path d="M12 8v8M8 12h8"/></svg>',
  edit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>',
  trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/></svg>',
  plusCircle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9.5"/><path d="M12 8v8M8 12h8"/></svg>',
  x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  cardIcon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="7.5" y="3" width="9" height="5.5" rx="2.75" fill="currentColor" stroke="none"/><rect x="2.5" y="15.5" width="8" height="5.5" rx="2.75" fill="currentColor" stroke="none"/><rect x="13.5" y="15.5" width="8" height="5.5" rx="2.75" fill="currentColor" stroke="none"/><path d="M12 8.5V12M6.5 15.5V14.2A2.2 2.2 0 0 1 8.7 12h6.6a2.2 2.2 0 0 1 2.2 2.2v1.3"/></svg>',
  addSub: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="11" height="6" rx="3"/><path d="M6 9v6.5a2.5 2.5 0 0 0 2.5 2.5H11"/><path d="M18 13v8M14 17h8"/></svg>',
  up: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M6 11l6-6 6 6"/></svg>',
  down: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M6 13l6 6 6-6"/></svg>',
  left: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>',
  right: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  folder: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z"/></svg>',
  open: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6M20 4l-9 9M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4"/></svg>',
  chevrons: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m8 9 4-4 4 4M8 15l4 4 4-4"/></svg>',
  chevDown: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m7 10 5 5 5-5"/></svg>',
  sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M4.6 4.6 6 6M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4"/></svg>',
  moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/></svg>',
  system: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v17" /><path d="M12 3.5a8.5 8.5 0 0 1 0 17z" fill="currentColor"/></svg>',
  plus: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
};
window.FT_ICONS = I;

/* Liquid glass: the glint and rim light follow the cursor; the jelly motion is an underdamped spring
   per element, so it wobbles once and stays interruptible. STIFF 380 / DAMP 22 (user-approved). */
const STIFF = 380, DAMP = 22; // damping ratio ~0.56: one soft overshoot, then it settles
const KEYS = ['x', 'y', 'sx', 'sy'];
const jellies = new WeakMap();
// Round glass buttons and groups scale evenly (stretch 0) so they never go oval; the text capsule may stretch a little.
const cfg = el => el.matches('.btn-primary, .btn-secondary, .btn-danger') ? { shift: 2, stretch: .03, hover: 1.04, press: .94 }
  : el.classList.contains('glass-group') ? { shift: 1, stretch: 0, hover: 1.03, press: .96 }
  : { shift: 1, stretch: 0, hover: 1.05, press: .92 };

function jelly(el) {
  let j = jellies.get(el);
  if (!j) {
    j = { el, s: { x: 0, y: 0, sx: 1, sy: 1 }, v: { x: 0, y: 0, sx: 0, sy: 0 }, t: { x: 0, y: 0, sx: 1, sy: 1 }, run: false, last: 0, pressed: false };
    jellies.set(el, j);
  }
  return j;
}
function paint(j) {
  const { x, y, sx, sy } = j.s;
  j.el.style.transform = `translate(${x.toFixed(2)}px, ${y.toFixed(2)}px) scale(${sx.toFixed(4)}, ${sy.toFixed(4)})`;
}
function drive(j, target) {
  Object.assign(j.t, target);
  if (reduceMotion.matches) { Object.assign(j.s, j.t); paint(j); return; }
  if (j.run) return;
  j.run = true; j.last = performance.now();
  requestAnimationFrame(function step(now) {
    const dt = Math.min(.032, (now - j.last) / 1000); j.last = now;
    let live = false;
    for (const k of KEYS) {
      const a = -STIFF * (j.s[k] - j.t[k]) - DAMP * j.v[k];
      j.v[k] += a * dt; j.s[k] += j.v[k] * dt;
      if (Math.abs(j.v[k]) > 1e-3 || Math.abs(j.s[k] - j.t[k]) > 1e-4) live = true;
    }
    if (!live) { Object.assign(j.s, j.t); KEYS.forEach(k => j.v[k] = 0); }
    paint(j);
    if (live && j.el.isConnected) requestAnimationFrame(step); else j.run = false;
  });
}
function follow(el, e) {
  const r = el.getBoundingClientRect(), px = e.clientX - r.left, py = e.clientY - r.top;
  el.style.setProperty('--mx', px + 'px'); el.style.setProperty('--my', py + 'px');
  const c = cfg(el), j = jelly(el);
  const dx = Math.max(-1, Math.min(1, px / r.width * 2 - 1)), dy = Math.max(-1, Math.min(1, py / r.height * 2 - 1));
  const base = j.pressed ? c.press : c.hover;
  drive(j, {
    x: dx * c.shift, y: dy * c.shift,
    sx: base * (1 + Math.abs(dx) * c.stretch - Math.abs(dy) * c.stretch * .5),
    sy: base * (1 + Math.abs(dy) * c.stretch - Math.abs(dx) * c.stretch * .5),
  });
}
const lgOf = e => { const el = e.target.closest && e.target.closest(':is(#app, .scrim) .lg'); return el && !el.disabled ? el : null; };
document.addEventListener('pointermove', e => {
  const el = lgOf(e); if (el) follow(el, e);
});
document.addEventListener('pointerout', e => {
  const el = lgOf(e);
  if (el && !el.contains(e.relatedTarget)) { const j = jelly(el); j.pressed = false; drive(j, { x: 0, y: 0, sx: 1, sy: 1 }); }
});
// Liquid segmented pills (.liquid) never move when pressed, as in Corlane: no press squeeze, no release wobble.
const pressOf = e => { const el = lgOf(e); return el && !el.classList.contains('liquid') ? el : null; };
document.addEventListener('pointerdown', e => {
  const el = pressOf(e); if (!el) return;
  const j = jelly(el); j.pressed = true; follow(el, e);
});
document.addEventListener('pointerup', e => {
  const el = pressOf(e); if (!el) return;
  const j = jelly(el), c = cfg(el);
  j.pressed = false;
  // release kick: the jelly wobble (an even pop for round buttons so they never go oval)
  const kick = (1 - c.press) * 5;
  j.v.sx += kick; j.v.sy += c.stretch ? -kick : kick;
  follow(el, e);
});

/* Liquid segmented control: the shared glass pill from Photero and Lumen (their liquidSeg.js), ported from the
   owner's Songs page (Apple's iOS 26 segmented picker):
   - two edge springs: the leading edge is stiffer, so the drop stretches toward the target and the trailing edge
     catches up (one soft wobble)
   - lift spring: the bubble swells and turns into a clear, magnifying lens while it travels, then settles
   - squash from speed; drag the selected bubble (1:1), release snaps to the segment nearest where the flick is
     heading (Apple's momentum projection)
   app.js owns the buttons (their text, `active` class and ARIA); this only drives the bubble and its lens.
   Buttons need data-v. Returns { select(v, instant), destroy() }. */
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
let segCount = 0;
function liquidSeg(root, onPick) {
  const bub = document.createElement('span'); bub.className = 'bubble'; bub.setAttribute('aria-hidden', 'true');
  root.prepend(bub); root.classList.add('liquid');
  const S = { L: 0, R: 0, lift: 0 }, V = { L: 0, R: 0, lift: 0 }, T = { L: 0, R: 0, lift: 0 };
  let run = false, last = 0, drag = null, value = null, suppress = false, dead = false;
  const items = () => [...root.querySelectorAll(':scope > button[data-v]')];
  const rectOf = b => ({ L: b.offsetLeft, R: b.offsetLeft + b.offsetWidth });
  // The lens: a copy of the labels inside the bubble, lined up with the real ones and magnified while lifted.
  const view = document.createElement('div'), lens = document.createElement('div');
  view.className = 'lens-view'; lens.className = 'lens'; lens.setAttribute('inert', 'true');
  view.appendChild(lens); bub.appendChild(view);
  // Edge bending: an SVG displacement filter on the lens content pulls pixels near the rim from further in.
  const fid = `ft-bend-${++segCount}`, NS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('width', '0'); svg.setAttribute('height', '0'); svg.setAttribute('aria-hidden', 'true');
  svg.style.position = 'absolute';
  svg.innerHTML = `<filter id="${fid}" x="0" y="0" width="1" height="1" color-interpolation-filters="sRGB">
    <feImage result="map" x="0" y="0" preserveAspectRatio="none"/>
    <feDisplacementMap in="SourceGraphic" in2="map" scale="0" xChannelSelector="R" yChannelSelector="G"/></filter>`;
  document.body.appendChild(svg);
  const feImg = svg.querySelector('feImage'), feDisp = svg.querySelector('feDisplacementMap');
  const maps = new Map(); let mapKey = '';
  function bendMap(w, h) {
    const key = w + 'x' + h; if (maps.has(key)) return maps.get(key);
    const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
    const ctx = cv.getContext('2d'), img = ctx.createImageData(w, h), d = img.data;
    const r = Math.min(w, h) / 2, band = Math.min(r * .9, 14);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const px = x + .5, py = y + .5, ax = clamp(px, r, w - r), dx = ax - px, dy = h / 2 - py;
      const dd = Math.hypot(dx, dy) || 1, e = r - dd, i = (y * w + x) * 4;
      let R = 128, G = 128;
      if (e >= 0 && e < band) { const f = (1 - e / band) ** 2; R = 128 + dx / dd * f * 127; G = 128 + dy / dd * f * 127; }
      d[i] = R; d[i + 1] = G; d[i + 2] = 128; d[i + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
    const url = cv.toDataURL(); maps.set(key, url); return url;
  }
  function bend(w, h, lift) {
    if (lift < .02 || w < 2 || h < 2) { view.style.filter = ''; return; }
    const W = Math.max(8, Math.round(w / 4) * 4), H = Math.round(h), key = W + 'x' + H;
    if (key !== mapKey) { mapKey = key; feImg.setAttribute('href', bendMap(W, H)); }
    feImg.setAttribute('width', w.toFixed(1)); feImg.setAttribute('height', H);
    feDisp.setAttribute('scale', (lift * 10).toFixed(2));
    view.style.filter = `url(#${fid})`;
  }
  function syncLens() {
    lens.replaceChildren(...items().map(b => {
      const c = b.cloneNode(true);
      for (const n of [c, ...c.querySelectorAll('*')]) for (const a of ['id', 'role', 'aria-selected', 'aria-pressed', 'aria-controls', 'title', 'data-mode']) n.removeAttribute(a);
      c.tabIndex = -1; c.removeAttribute('data-v'); c.style.webkitMaskImage = c.style.maskImage = ''; return c;
    }));
    const cs = getComputedStyle(root);
    lens.style.padding = cs.padding; lens.style.gap = cs.gap;
    lens.style.width = root.scrollWidth + 'px'; lens.style.height = root.clientHeight + 'px';
  }
  const mo = new MutationObserver(ms => { if (ms.some(m => !bub.contains(m.target))) syncLens(); });
  mo.observe(root, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['class'] });
  function paint() {
    const w = Math.max(0, S.R - S.L), h = bub.offsetHeight, top = bub.offsetTop, speed = Math.abs(V.L + V.R) / 2;
    const lift = clamp(S.lift, 0, 1.2), squash = clamp(speed * .00005, 0, .06);
    // lifted, the drop grows past the bar: a little taller than the bar, and a little wider
    const growY = Math.max(.06, root.offsetHeight * 1.06 / Math.max(1, h) - 1);
    const sx = 1 + lift * Math.min(.1, 8 / Math.max(1, w)), sy = 1 + lift * growY - squash;
    const m = 1 + lift * .1;
    bub.style.width = w.toFixed(2) + 'px';
    bub.style.transform = `translateX(${S.L.toFixed(2)}px) scale(${sx.toFixed(4)},${sy.toFixed(4)})`;
    bub.style.setProperty('--lift', clamp(S.lift, 0, 1).toFixed(3));
    lens.style.left = (-S.L).toFixed(2) + 'px'; lens.style.top = (-top) + 'px';
    lens.style.transformOrigin = `${(S.L + w / 2).toFixed(2)}px ${(top + h / 2).toFixed(2)}px`;
    lens.style.transform = `scale(${(m / sx).toFixed(4)},${(m / sy).toFixed(4)})`;
    bend(w, h, clamp(S.lift, 0, 1));
    // hide the real labels where the lens covers them, so only the magnified copy shows there
    const c = S.L + w / 2, half = w * sx / 2;
    for (const b of items()) {
      const a = b.offsetLeft, x0 = c - half - a + 1, x1 = c + half - a - 1;
      const mk = x1 <= 0 || x0 >= b.offsetWidth ? '' :
        `linear-gradient(90deg,#000 ${(x0 - 3).toFixed(1)}px,transparent ${x0.toFixed(1)}px,transparent ${x1.toFixed(1)}px,#000 ${(x1 + 3).toFixed(1)}px)`;
      b.style.webkitMaskImage = b.style.maskImage = mk;
    }
  }
  const nearest = x => items().reduce((best, b) => {
    const d = Math.abs(b.offsetLeft + b.offsetWidth / 2 - x);
    return d < best.d ? { b, d } : best;
  }, { b: null, d: Infinity }).b;
  function step(now) {
    if (dead) return;
    const dt = Math.min(.032, (now - last) / 1000); last = now;
    const dir = Math.sign((T.L + T.R) - (S.L + S.R));
    const k = { L: dir < 0 ? 300 : 190, R: dir > 0 ? 300 : 190, lift: 170 };
    let live = false;
    for (const key of ['L', 'R', 'lift']) {
      if (drag && key !== 'lift') continue;           // while dragging, the centre follows the pointer (below)
      const c = 2 * Math.sqrt(k[key]) * (key === 'lift' ? .9 : .82);
      V[key] += (-k[key] * (S[key] - T[key]) - c * V[key]) * dt; S[key] += V[key] * dt;
      if (Math.abs(V[key]) > .5 || Math.abs(S[key] - T[key]) > .05) live = true;
    }
    // The pill is the bubble's world: past the first or last segment an edge meets a wall (4px of give) and
    // stops, so the other edge catches up as a squash instead of the bubble flying out across the toolbar.
    if (!drag) {
      const all = items(), lo = all[0]?.offsetLeft ?? 0, hi = all.length ? all[all.length - 1].offsetLeft + all[all.length - 1].offsetWidth : 0;
      for (const key of ['L', 'R']) {
        if (S[key] > hi + 4) { S[key] = hi + 4; V[key] = Math.min(0, V[key]); }
        if (S[key] < lo - 4) { S[key] = lo - 4; V[key] = Math.max(0, V[key]); }
      }
    }
    // stay lifted until both edges have almost arrived, then settle down
    if (!drag && T.lift > 0 && Math.abs(S.L - T.L) < 3 && Math.abs(S.R - T.R) < 3) T.lift = 0;
    if (drag) {
      // width follows the label under the pointer, like the iOS lens fitting a longer or shorter label
      const u = nearest(drag.cx), tw = u ? u.offsetWidth : drag.w;
      const kw = 240, cw = 2 * Math.sqrt(kw) * .85;
      drag.wv += (-kw * (drag.w - tw) - cw * drag.wv) * dt; drag.w += drag.wv * dt;
      S.L = drag.cx - drag.w / 2; S.R = drag.cx + drag.w / 2;
      live = true;
    }
    if (!live) { Object.assign(S, T); V.L = V.R = V.lift = 0; }
    paint();
    if (live && root.isConnected) requestAnimationFrame(step); else run = false;
  }
  function kick() {
    if (reduceMotion.matches) { Object.assign(S, T); S.lift = 0; paint(); return; }
    if (run) return; run = true; last = performance.now(); requestAnimationFrame(step);
  }
  function select(v, instant) {
    const btn = items().find(b => b.dataset.v === v);
    if (!btn) { bub.style.opacity = '0'; value = null; return; }
    bub.style.opacity = '';
    const first = value === null || !S.R; value = v;
    const r = rectOf(btn); T.L = r.L; T.R = r.R;
    if (instant || first) { syncLens(); Object.assign(S, T); S.lift = T.lift = 0; V.L = V.R = V.lift = 0; paint(); return; }
    T.lift = 1; kick();
  }
  const localX = e => e.clientX - root.getBoundingClientRect().left + root.scrollLeft;
  const rubber = (o, dim, c = .55) => (o * dim * c) / (dim + c * Math.abs(o));
  const onClickCapture = e => { if (suppress && e.target.closest('button[data-v]')) { e.stopPropagation(); e.preventDefault(); } };
  const onDown = e => {
    const b = e.target.closest('button[data-v]');
    if (e.button !== 0 || !b || b.dataset.v !== value || b.disabled || reduceMotion.matches) return;
    const x = localX(e);
    drag = { x0: x, c0: (S.L + S.R) / 2, cx: (S.L + S.R) / 2, w: S.R - S.L, wv: 0, hist: [{ x, t: performance.now() }], moved: false };
    try { root.setPointerCapture(e.pointerId); } catch { /* pointer already gone */ }
    // no lift on press: the bubble only turns into the lens once the drag really moves (below)
  };
  const onMove = e => {
    if (!drag) return;
    const x = localX(e), dx = x - drag.x0;
    if (!drag.moved && Math.abs(dx) > 6) { drag.moved = true; T.lift = 1; kick(); }
    const all = items(), first = all[0], lastB = all[all.length - 1];
    const min = first.offsetLeft + first.offsetWidth / 2, max = lastB.offsetLeft + lastB.offsetWidth / 2;
    let cx = drag.c0 + dx;
    if (cx < min) cx = min - rubber(min - cx, drag.w);    // soft edges, never a hard stop
    if (cx > max) cx = max + rubber(cx - max, drag.w);
    drag.cx = cx; S.L = cx - drag.w / 2; S.R = cx + drag.w / 2;
    drag.hist.push({ x, t: performance.now() }); if (drag.hist.length > 5) drag.hist.shift();
    const under = nearest(cx);
    all.forEach(b => b.classList.toggle('under', b === under && b.dataset.v !== value));
  };
  const onEnd = () => {
    if (!drag) return;
    const d = drag; drag = null;
    const h = d.hist, a = h[0], z = h[h.length - 1], dtm = Math.max(1, z.t - a.t);
    const vel = (z.x - a.x) / dtm * 1000;
    const projected = (S.L + S.R) / 2 + (vel / 1000) * .99 / (1 - .99);
    const b = d.moved ? nearest(projected) : items().find(x => x.dataset.v === value);
    items().forEach(x => x.classList.remove('under'));
    V.L = V.R = clamp(vel, -900, 900);                 // hand the pointer's velocity to the springs (a flick, not a throw)
    const changed = b && b.dataset.v !== value;
    if (b) { value = b.dataset.v; const r = rectOf(b); T.L = r.L; T.R = r.R; if (d.moved || changed) T.lift = 1; kick(); }
    if (changed) onPick(value);
    if (d.moved) { suppress = true; setTimeout(() => { suppress = false; }, 0); }   // the drag's own click must not re-pick
  };
  const onResize = () => { if (value !== null) select(value, true); };
  const ro = new ResizeObserver(onResize); ro.observe(root);
  root.addEventListener('click', onClickCapture, true);
  root.addEventListener('pointerdown', onDown);
  root.addEventListener('pointermove', onMove);
  root.addEventListener('pointerup', onEnd);
  root.addEventListener('pointercancel', onEnd);
  // A drag whose pointer is taken away (window loses focus, capture dropped mid re-render) never gets its pointerup
  root.addEventListener('lostpointercapture', onEnd);
  window.addEventListener('blur', onEnd);
  return {
    select,
    destroy() {
      dead = true; mo.disconnect(); ro.disconnect(); svg.remove(); bub.remove(); root.classList.remove('liquid');
      root.removeEventListener('click', onClickCapture, true);
      root.removeEventListener('pointerdown', onDown); root.removeEventListener('pointermove', onMove);
      root.removeEventListener('pointerup', onEnd); root.removeEventListener('pointercancel', onEnd);
      root.removeEventListener('lostpointercapture', onEnd); window.removeEventListener('blur', onEnd);
      items().forEach(b => { b.style.webkitMaskImage = b.style.maskImage = ''; });
    },
  };
}
window.FT_liquidSeg = liquidSeg;
})();
