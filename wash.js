/* The dirty cars you can wipe clean. Used on the booking form, the home page and monthly.html. */
/* each car: picture width, height, squares across, and which squares have car in them */
const WASH_CARS = {
  gallardo: [1200, 476, 68, '00000000000000000 00003fffc00000000 0000fffffc0000000 0003ffffff8000000 000ffffffff000000 03fffffffffe00000 3fffffffffffe0000 3ffffffffffffe000 7fffffffffffff800 7fffffffffffffe00 7ffffffffffffff80 7ffffffffffffffe0 7fffffffffffffff0 7fffffffffffffff8 7fffffffffffffffc 7fffffffffffffffc 7fffffffffffffffc 7fffffffffffffffc 3fffffffffffffff8 3f01ffffffffffffc 00000fffffffffff8 0000001fffffffff0 0000000ffffffffc0 00000007ffffff800 00000003fc0000000 00000001f00000000 00000000000000000'],
  ferrari: [960, 450, 56, '00000000000000 0001fffff00000 0007fffffc0000 000ffffffe0000 003fffffff0000 0c7fffffff8000 1fffffffffc000 3fffffffffe000 3fffffffffff00 7fffffffffffc0 7fffffffffffe0 7ffffffffffff0 7ffffffffffff0 7ffffffffffff0 7ffffffffffff8 7ffffffffffff8 7ffffffffffff8 7ffffffffffff0 7ffffffffffff0 7ffffffffffff0 7ffffffffffff0 3f3ffffffffff0 3f1e00003fffe0 000c0000000fc0 00000000000000'],
  huracan: [900, 649, 52, '0000000000000 001ffffc00000 01fffffe00000 07ffffff80000 0fffffffe0000 1ffffffffc000 1ffffffffc000 1ffffffffe000 7fffffffff000 7fffffffffc00 1ffffffffff00 1ffffffffff80 1ffffffffffc0 0ffffffffffc0 0ffffffffffe0 0ffffffffffe0 0fffffffffff0 07ffffffffff0 07ffffffffff8 07ffffffffff8 07ffffffffff8 07ffffffffff0 07ffffffffff0 03ffffffffff0 03ffffffffff8 03ffffffffff8 03ffffffffff8 03ffffffffff8 01ffffffffff8 01fffffffffe0 00fffffffffc0 007fffffffc00 007ffffffc000 001fffff80000 0003ffe000000 0000000000000 0000000000000'],
};
window.dirtyCar = (cv, {car, src, writing, change = () => {}, suds = () => {}, shine = () => {}}) => {
  const [W, H, cols, map] = WASH_CARS[car], g = cv.getContext('2d'), CELL = 18, rows = map.split(' ').length;
  cv.width = W; cv.height = H;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const MAP = map.split(' ').map(r => [...r].map(h => parseInt(h, 16).toString(2).padStart(4, '0')).join('')).join('');
  const all = [...MAP].filter(c => c === '1').length;
  let cells = [], left = all, done = false, ready = false, last = null, busy = false, run = 0, washed = 0;
  const img = new Image();
  const pct = () => done ? 100 : Math.min(99, Math.floor((1 - left / all) * 100));
  function dirty(){
    run++; busy = false; done = false; last = null; left = all; washed = 0; cells = [...MAP].map(c => c === '1');
    g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, W, H); g.drawImage(img, 0, 0, W, H);
    g.globalCompositeOperation = 'destination-out';
    if (writing) write();
    ready = true; change(0, false);
  }
  /* WASH ME, finger written on the door */
  function write(){
    g.lineWidth = 12; g.lineCap = g.lineJoin = 'round'; g.strokeStyle = 'rgba(0,0,0,.92)';
    const L = {W:[[0,0,.22,1,.5,.35,.78,1,1,0]], A:[[0,1,.5,0,1,1],[.2,.65,.8,.65]], S:[[.95,.12,.5,0,.1,.2,.2,.45,.8,.58,.9,.85,.5,1,.05,.88]], H:[[0,0,0,1],[1,0,1,1],[0,.5,1,.48]], M:[[0,1,.1,0,.5,.6,.9,0,1,1]], E:[[1,0,0,0,0,1,1,1],[0,.5,.8,.48]]};
    let x = 0; g.save(); g.translate(W * writing.x, H * writing.y); g.rotate(writing.tilt); g.scale(writing.size, writing.size);
    for (const c of 'WASH ME') {
      if (c === ' ') { x += 20; continue; }
      for (const s of L[c]) { g.beginPath(); for (let i = 0; i < s.length; i += 2) g[i ? 'lineTo' : 'moveTo'](x + s[i] * 32, s[i + 1] * 84); g.stroke(); }
      x += 47;
    }
    g.restore();
  }
  function spot(cx, cy, R){
    const f = g.createRadialGradient(cx, cy, R * .55, cx, cy, R); f.addColorStop(0, '#000'); f.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = f; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.fill();
    const r = Math.ceil(R / CELL), ci = Math.floor(cx / CELL), ri = Math.floor(cy / CELL);
    for (let i = Math.max(0, ri - r); i <= Math.min(rows - 1, ri + r); i++) for (let j = Math.max(0, ci - r); j <= Math.min(cols - 1, ci + r); j++)
      if (cells[i * cols + j] && Math.hypot((j + .5) * CELL - cx, (i + .5) * CELL - cy) < R * .72) { cells[i * cols + j] = false; left--; }
  }
  function wipe(x, y, R){
    if (done || !ready) return;
    const a = last || [x, y], n = Math.max(1, Math.ceil(Math.hypot(x - a[0], y - a[1]) / (R / 4)));
    for (let k = 1; k <= n; k++) spot(a[0] + (x - a[0]) * k / n, a[1] + (y - a[1]) * k / n, R);
    last = [x, y];
    /* only done once the dirt is really gone, nothing finishes by itself */
    if (left <= all * .005) finish(); else change(pct(), false);
  }
  function finish(){
    if (done) return;
    done = true; last = null; busy = false; const me = ++run; let k = 0;
    const fade = () => { if (me !== run) return; g.fillStyle = 'rgba(0,0,0,.2)'; g.fillRect(0, 0, W, H); if (++k < 26) requestAnimationFrame(fade); else g.clearRect(0, 0, W, H); };
    calm ? g.clearRect(0, 0, W, H) : fade();
    setTimeout(() => { if (me === run) { run++; g.clearRect(0, 0, W, H); } }, 1000);
    change(100, true); if (!calm) shine();
  }
  /* scrub from one side to the other by itself: from and to go 0 to 1 */
  function scrub(from, to, ms, then){
    if (done || !ready) return;
    if (calm) { if (to >= 1) return finish(); for (let x = from * W; x <= to * W; x += 30) for (let y = 0; y <= H; y += 30) spot(x, y, 58); change(pct(), false); return; }
    const me = ++run, t0 = performance.now(); let at = 0; busy = true; last = null;
    const go = t => {
      if (me !== run) return;
      const k = Math.min(1, Math.max(0, (t - t0) / ms)); let x, y;
      /* small steps, so a slow phone still covers the whole car instead of cutting corners */
      do { at = Math.min(k, at + .006); x = (from + (to - from) * at) * W; y = H * (.5 + .46 * Math.sin(at * Math.PI * 17 * Math.max(.3, to - from))); wipe(x, y, 58); } while (at < k && !done);
      const b = cv.getBoundingClientRect(); if (!done && Math.random() < .5) suds(b.left + x / W * b.width, b.top + y / H * b.height);
      if (done) return;
      if (k < 1) requestAnimationFrame(go); else { busy = false; last = null; if (to >= 1) finish(); }
    };
    requestAnimationFrame(go);
  }
  const move = e => {
    if (busy || done || (e.pointerType !== 'mouse' && e.type === 'pointermove' && !e.buttons)) return;
    const b = cv.getBoundingClientRect(), was = left;
    wipe((e.clientX - b.left) / b.width * W, (e.clientY - b.top) / b.height * H, Math.max(58, 17 / b.width * W));
    if (left < was && Math.random() < .5) suds(e.clientX, e.clientY);
  };
  cv.addEventListener('pointerdown', e => { last = null; move(e); });
  cv.addEventListener('pointermove', move);
  for (const n of ['pointerup', 'pointerleave', 'pointercancel']) cv.addEventListener(n, () => { if (!busy) last = null; });
  img.onload = dirty; img.src = src;
  return {
    get done(){ return done; }, dirty,
    wash: () => scrub(0, 1, 2600),
    /* wash up to this much of the car (booking form progress) */
    upTo: k => { if (k > washed) { const a = washed; washed = k; scrub(a, k, 900); } }
  };
};

/* Vehicle sizes, used on both pages. Prices come from prices.js. */
window.SIZES = (() => {
  const wheel = x => `<circle cx="${x}" cy="61" r="12.5" fill="#15171d"/><circle cx="${x}" cy="61" r="6.5" fill="#d9dbe1"/><circle cx="${x}" cy="61" r="2" fill="#15171d"/>`;
  const pic = (body, glass, lines, a, b) => `<svg viewBox="0 0 200 78" aria-hidden="true"><ellipse cx="100" cy="73.5" rx="90" ry="2.5" fill="rgba(0,0,0,.14)"/><path class="vb" d="${body}"/><path class="vg" d="${glass}"/><path d="${lines}" fill="none" stroke="rgba(0,0,0,.2)" stroke-width="1.4" stroke-linecap="round"/>${wheel(a)}${wheel(b)}</svg>`;
  return {
    car: {price:'car', t:'Car', d:'Coupe, sedan or hatchback', full:'Car',
      svg: pic('M10 55C9 47 13 43 23 41L57 36C70 25 85 19 105 19C126 19 139 26 151 35L179 38C188 40 191 46 190 54L188 62H170A16 16 0 0 0 138 62H62A16 16 0 0 0 30 62H14Q10 61 10 55Z', 'M67 36C77 28 88 24 101 24V36ZM106 24C122 24 132 29 141 36H106Z', 'M103.500 40V60M110 42H117M14 48H22M181 45H189', 46, 154)},
    suv: {price:'suv', t:'SUV or truck', d:'5 seats, or a pickup', full:'SUV or truck',
      svg: pic('M10 54C9 44 12 39 24 37L54 33L69 16C72 13 77 12 84 12H150C158 12 162 14 166 19L183 34C190 38 191 44 190 54L188 62H170A16 16 0 0 0 138 62H62A16 16 0 0 0 30 62H14Q10 61 10 54Z', 'M65 32L76 20Q79 17 83 17H104V32ZM109 17H134V32H109ZM139 17H150Q156 17 160 21L170 32H139Z', 'M106.500 37V60M136.500 37V45M113 40H120M14 46H23M180 42H188', 46, 154)},
    big: {price:'suv', t:'7-seat or van', d:'3 rows, minivan or van', full:'7-seat SUV or van',
      svg: pic('M8 53C7 42 10 37 20 35L46 31L63 11Q66 7 74 7H177Q185 7 187 14L192 36Q194 45 192 55L191 62H172A16 16 0 0 0 140 62H58A16 16 0 0 0 26 62H12Q8 61 8 53Z', 'M57 30L70 14Q72 12 76 12H96V30ZM101 12H134V30H101ZM139 12H173Q179 12 181 17L184 30H139Z', 'M98.500 35V60M136.500 35V46M105 38H112M129 38H122M12 44H21M184 40H192', 42, 156)}
  };
})();
window.sizeCards = WASH => Object.entries(SIZES).map(([k, z]) => `<button type="button" data-size="${k}" aria-pressed="false">${z.svg}<b>${z.t}</b><em>${z.d}</em><i>from $${WASH[k] || WASH[z.price]}</i></button>`).join('');
